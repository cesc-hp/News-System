using System.Collections.Generic;
// using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity.Interfaces;

namespace PremiumTeshIdentity.Shared.Interfaces
{
    public interface IAppRolesDto
    {
        int PageSize { get; set; }
        int TotalCount { get; set; }
        List<IAppRoleDto> AppRoles { get; }
    }
}
