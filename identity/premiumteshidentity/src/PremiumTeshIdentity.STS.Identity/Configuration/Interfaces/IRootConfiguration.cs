using PremiumTeshIdentity.Shared.Configuration.Identity;

namespace PremiumTeshIdentity.STS.Identity.Configuration.Interfaces
{
    public interface IRootConfiguration
    {
        AdminConfiguration AdminConfiguration { get; }

        RegisterConfiguration RegisterConfiguration { get; }
        ForgotPasswordConfiguration ForgotPasswordConfiguration { get; }

        IdentityDataConfiguration IdentityDataConfiguration { get; }
        IdentityServerDataConfiguration IdentityServerDataConfiguration { get; }
    }
}





