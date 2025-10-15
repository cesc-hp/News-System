using PremiumTeshIdentity.Shared.Configuration.Identity;
using PremiumTeshIdentity.STS.Identity.Configuration.Interfaces;

namespace PremiumTeshIdentity.STS.Identity.Configuration
{
    public class RootConfiguration : IRootConfiguration
    {
        public AdminConfiguration AdminConfiguration { get; } = new AdminConfiguration();
        public RegisterConfiguration RegisterConfiguration { get; } = new RegisterConfiguration();
        public ForgotPasswordConfiguration ForgotPasswordConfiguration { get; } = new ForgotPasswordConfiguration();

        public IdentityDataConfiguration IdentityDataConfiguration { get; } = new IdentityDataConfiguration();

        public IdentityServerDataConfiguration IdentityServerDataConfiguration { get; } = new IdentityServerDataConfiguration();
    }
}





