using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity;
using PremiumTeshIdentity.Shared.Interfaces;

namespace PremiumTeshIdentity.Shared.Dtos.Identity
{
    public class IdentityRoleDto : RoleDto<string>, IAppRoleDto
    {
        public string ApplicationName { get ; set ;}
    }
}





