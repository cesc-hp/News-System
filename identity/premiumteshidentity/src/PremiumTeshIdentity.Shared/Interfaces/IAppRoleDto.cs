using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity.Interfaces;

namespace PremiumTeshIdentity.Shared.Interfaces
{
    public interface IAppRoleDto : IRoleDto
    {
        string ApplicationName { get; set; }
    }
}
