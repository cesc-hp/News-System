using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity;
using PremiumTeshIdentity.Shared.Interfaces;
using System.Collections.Generic;
using System.Linq;

namespace PremiumTeshIdentity.Shared.Dtos.Identity
{
    public class IdentityRolesDto : RolesDto<IdentityRoleDto, string>, IAppRolesDto
    {
        public List<IdentityRoleDto> AppRoles { get; set; }
        List<IAppRoleDto> IAppRolesDto.AppRoles => Roles.Cast<IAppRoleDto>().ToList();
    }
}





