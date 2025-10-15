using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity;

namespace PremiumTeshIdentity.Shared.Dtos.Identity
{
    public class IdentityUserDto : UserDto<string>
    {
        public string RoleName { get ; set ;}
    }
}





