using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel;
using AutoMapper;
using IdentityModel;
using IdentityServer4.AccessTokenValidation;
using IdentityServer4.Extensions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using PremiumTeshIdentity.Admin.Api.Configuration.Constants;
using PremiumTeshIdentity.Admin.Api.Dtos.Roles;
using PremiumTeshIdentity.Admin.Api.Dtos.Users;
using PremiumTeshIdentity.Admin.Api.ExceptionHandling;
using PremiumTeshIdentity.Admin.Api.Helpers.Localization;
using PremiumTeshIdentity.Admin.Api.Resources;
using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity;
using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Services.Interfaces;
using PremiumTeshIdentity.Shared.Dtos.Identity;
using System.Text.Json;

namespace PremiumTeshIdentity.Admin.Api.Controllers
{
    [Route("api-identity/[controller]")]
    [ApiController]
    [TypeFilter(typeof(ControllerExceptionFilterAttribute))]
    [Produces("application/json", "application/problem+json")]
    [Authorize(Policy = AuthorizationConsts.AdministrationPolicy)]
    public class UsersRoleController<TUserDto, TRoleDto, TUser, TRole, TKey, TUserClaim, TUserRole, TUserLogin, TRoleClaim, TUserToken,
            TUsersDto, TRolesDto, TUserRolesDto, TUserClaimsDto,
            TUserProviderDto, TUserProvidersDto, TUserChangePasswordDto, TRoleClaimsDto, TUserClaimDto> : ControllerBase
        where TUserDto : UserDto<TKey>, new()
        where TRoleDto : RoleDto<TKey>, new()
        where TUser : IdentityUser<TKey>
        where TRole : IdentityRole<TKey>
        where TKey : IEquatable<TKey>
        where TUserClaim : IdentityUserClaim<TKey>
        where TUserRole : IdentityUserRole<TKey>
        where TUserLogin : IdentityUserLogin<TKey>
        where TRoleClaim : IdentityRoleClaim<TKey>
        where TUserToken : IdentityUserToken<TKey>
        where TUsersDto : UsersDto<TUserDto, TKey>
        where TRolesDto : RolesDto<TRoleDto, TKey>
        where TUserRolesDto : UserRolesDto<TRoleDto, TKey>
        where TUserClaimsDto : UserClaimsDto<TUserClaimDto, TKey>, new()
        where TUserProviderDto : UserProviderDto<TKey>
        where TUserProvidersDto : UserProvidersDto<TKey>
        where TUserChangePasswordDto : UserChangePasswordDto<TKey>
        where TRoleClaimsDto : RoleClaimsDto<TKey>
        where TUserClaimDto : UserClaimDto<TKey>
    {
        private readonly IIdentityService<TUserDto, TRoleDto, TUser, TRole, TKey, TUserClaim, TUserRole, TUserLogin, TRoleClaim, TUserToken,
            TUsersDto, TRolesDto, TUserRolesDto, TUserClaimsDto,
            TUserProviderDto, TUserProvidersDto, TUserChangePasswordDto, TRoleClaimsDto, TUserClaimDto> _identityService;
        private readonly IGenericControllerLocalizer<UsersRoleController<TUserDto, TRoleDto, TUser, TRole, TKey, TUserClaim, TUserRole, TUserLogin, TRoleClaim, TUserToken,
            TUsersDto, TRolesDto, TUserRolesDto, TUserClaimsDto,
            TUserProviderDto, TUserProvidersDto, TUserChangePasswordDto, TRoleClaimsDto, TUserClaimDto>> _localizer;

        private readonly IMapper _mapper;
        private readonly IApiErrorResources _errorResources;

        public UsersRoleController(IIdentityService<TUserDto, TRoleDto, TUser, TRole, TKey, TUserClaim, TUserRole, TUserLogin, TRoleClaim, TUserToken,
                TUsersDto, TRolesDto, TUserRolesDto, TUserClaimsDto,
                TUserProviderDto, TUserProvidersDto, TUserChangePasswordDto, TRoleClaimsDto, TUserClaimDto> identityService,
            IGenericControllerLocalizer<UsersRoleController<TUserDto, TRoleDto, TUser, TRole, TKey, TUserClaim, TUserRole, TUserLogin, TRoleClaim, TUserToken,
                TUsersDto, TRolesDto, TUserRolesDto, TUserClaimsDto,
                TUserProviderDto, TUserProvidersDto, TUserChangePasswordDto, TRoleClaimsDto, TUserClaimDto>> localizer, IMapper mapper, IApiErrorResources errorResources)
        {
            _identityService = identityService;
            _localizer = localizer;
            _mapper = mapper;
            _errorResources = errorResources;
        }

        [HttpGet]
        public async Task<ActionResult<TUsersDto>> Get(string applicationName, string searchText, int page = 1, int pageSize = 10)
        {
            var usersDto = await _identityService.GetUsersAsync(searchText, page, pageSize);
            if (usersDto.Users.Count > 0)
            {
                IEnumerable<IdentityUserDto> users = usersDto.Users.Cast<IdentityUserDto>();
                foreach (var v in users)
                {
                    var rolesDto = await _identityService.GetUserRolesAsync(v.Id.ToString());
                    // Console.WriteLine(JsonSerializer.Serialize(rolesDto));
                    if (rolesDto.Roles != null && rolesDto.Roles.Count > 0)
                    {
                        IEnumerable<IdentityRoleDto> roles = rolesDto.Roles.Cast<IdentityRoleDto>();

                        var rolesFilter = string.IsNullOrEmpty(applicationName) ?
                            roles.Select(r => r.Name).ToList() :
                            roles.Where(x => x.ApplicationName == applicationName).Select(r => r.Name).ToList();
                        v.RoleName = string.Join(",", rolesFilter);
                    }
                }
            }

            return Ok(usersDto);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(TKey id)
        {
            if (IsDeleteForbidden(id))
                return StatusCode((int)System.Net.HttpStatusCode.Forbidden);

            var user = new TUserDto { Id = id };

            await _identityService.GetUserAsync(user.Id.ToString());
            await _identityService.DeleteUserAsync(user.Id.ToString(), user);

            return Ok();
        }

        private bool IsDeleteForbidden(TKey id)
        {
            var userId = User.FindFirst(JwtClaimTypes.Subject);

            return userId == null ? false : userId.Value == id.ToString();
        }

        [HttpGet("{id}/Roles")]
        public async Task<ActionResult<UserRolesApiDto<TRoleDto>>> GetUserRoles(TKey id, int page = 1, int pageSize = 10)
        {
            var userRoles = await _identityService.GetUserRolesAsync(id.ToString(), page, pageSize);
            var userRolesApiDto = _mapper.Map<UserRolesApiDto<TRoleDto>>(userRoles);

            return Ok(userRolesApiDto);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetUserAndRole(string applicationName, TKey id)
        {
            var user = await _identityService.GetUserAsync(id.ToString());
            var rolesDto = await _identityService.GetUserRolesAsync(id.ToString());
            IEnumerable<IdentityRoleDto> roles = rolesDto.Roles.Cast<IdentityRoleDto>();

            return Ok(new UserAndRole<TKey> { 
                Email = user.Email,
                EmailConfirmed = user.EmailConfirmed,
                AccessFailedCount = user.AccessFailedCount,
                Id = user.Id,
                LockoutEnabled = user.LockoutEnabled,
                LockoutEnd = user.LockoutEnd,
                PhoneNumber = user.PhoneNumber,
                PhoneNumberConfirmed = user.PhoneNumberConfirmed,
                UserName = user.UserName,
                TwoFactorEnabled = user.TwoFactorEnabled,
                Roles = string.IsNullOrEmpty(applicationName) ?
                    roles.ToList() :
                    roles.Where(x => x.ApplicationName == applicationName).ToList()
            });
        }

        private async Task InsertUserRole(TKey id, TKey roleId)
        {
            UserRoleApiDto<TKey> role = new UserRoleApiDto<TKey>()
            {
                UserId = id,
                RoleId = roleId
            };
        
            var roleDto = _mapper.Map<TUserRolesDto>(role);

            await _identityService.CreateUserRoleAsync(roleDto);
        }

        private async Task DeleteUserRole(TKey id, TKey roleId)
        {
            var userRolesDto = _mapper.Map<TUserRolesDto>(new UserRoleApiDto<TKey> {
                UserId = id,
                RoleId = roleId
            });

            await _identityService.DeleteUserRoleAsync(userRolesDto);
        }

        [HttpPost]
        public async Task<IActionResult> AddUserAndRoleAsync([FromBody] UserAndRole<TKey> user)
        {
            if (!EqualityComparer<TKey>.Default.Equals(user.Id, default))
            {
                return BadRequest(_errorResources.CannotSetId());
            }

            var (identityResult, userId) = await _identityService.CreateUserAsync(new TUserDto {
                Email = user.Email,
                EmailConfirmed = user.EmailConfirmed,
                AccessFailedCount = user.AccessFailedCount,
                Id = user.Id,
                LockoutEnabled = user.LockoutEnabled,
                LockoutEnd = user.LockoutEnd,
                PhoneNumber = user.PhoneNumber,
                PhoneNumberConfirmed = user.PhoneNumberConfirmed,
                UserName = user.UserName,
                TwoFactorEnabled = user.TwoFactorEnabled,
            });

            var createdUser = await _identityService.GetUserAsync(userId.ToString());

            if (user.Roles != null && user.Roles.Count > 0)
            {
                foreach (var roleItem in user.Roles)
                {
                    var roleKey = ConvertToKeyFromString(roleItem.Id);
                    await InsertUserRole(createdUser.Id, roleKey);
                }
            }

            return CreatedAtAction(nameof(GetUserAndRole), new { id = createdUser.Id }, createdUser);
        }

        [HttpPut]
        public async Task<IActionResult> Put(string applicationName, [FromBody] UserAndRole<TKey> user)
        {
            if (EqualityComparer<TKey>.Default.Equals(user.Id, default))
            {
                return BadRequest(new {
                    Error = "Se debe poner el id del usuario a actualizar"
                });
            }

            await _identityService.GetUserAsync(user.Id.ToString());
            await _identityService.UpdateUserAsync(new TUserDto
            {
                Email = user.Email,
                EmailConfirmed = user.EmailConfirmed,
                AccessFailedCount = user.AccessFailedCount,
                Id = user.Id,
                LockoutEnabled = user.LockoutEnabled,
                LockoutEnd = user.LockoutEnd,
                PhoneNumber = user.PhoneNumber,
                PhoneNumberConfirmed = user.PhoneNumberConfirmed,
                UserName = user.UserName,
                TwoFactorEnabled = user.TwoFactorEnabled,
            });
            // var loopControl = true;
            // TUserRolesDto userRoles 
            var rolesDto = await _identityService.GetUserRolesAsync(user.Id.ToString(), 1, 10);

            // while (loopControl)
            // {
                if (rolesDto.Roles != null && rolesDto.Roles.Count > 0)
                {
                    IEnumerable<IdentityRoleDto> roles = rolesDto.Roles.Cast<IdentityRoleDto>();

                    var rolesFilter = string.IsNullOrEmpty(applicationName) ?
                        roles.Select(r => r.Id).ToList() :
                        roles.Where(x => x.ApplicationName == applicationName).Select(r => r.Id).ToList();
                    foreach (var role in rolesFilter)
                    {
                        if (user.Roles != null && user.Roles.Count > 0)
                        {
                            var result = user.Roles.Find(item => item.Id == role);
                            if (result == null)
                            {
                                await DeleteUserRole(user.Id, ConvertToKeyFromString(role));
                            }
                            else
                            {
                                user.Roles.Remove(result);
                            }
                        }
                        else
                        {
                            await DeleteUserRole(user.Id, ConvertToKeyFromString(role));
                        }
                    }
                }
                // else
                // {
                //     loopControl = false;
                // }
            // }

            if (user.Roles != null && user.Roles.Count > 0)
            {
                foreach (var roleItem in user.Roles)
                {
                    var roleKey = ConvertToKeyFromString(roleItem.Id);
                    await InsertUserRole(user.Id, roleKey);
                }
            }

            return Ok();
        }

        [HttpPost("ChangePassword")]
        public async Task<IActionResult> PostChangePassword([FromBody]UserChangePasswordApiDto<TKey> password)
        {
            var userChangePasswordDto = _mapper.Map<TUserChangePasswordDto>(password);

            await _identityService.UserChangePasswordAsync(userChangePasswordDto);

            return Ok();
        }

        public virtual TKey ConvertToKeyFromString(string id)
        {
            if (id == null)
            {
                return default(TKey);
            }
            return (TKey)TypeDescriptor.GetConverter(typeof(TKey)).ConvertFromInvariantString(id);
        }

    }
}





