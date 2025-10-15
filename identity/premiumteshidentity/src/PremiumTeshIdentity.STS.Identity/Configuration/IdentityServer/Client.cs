using System.Collections.Generic;
using PremiumTeshIdentity.STS.Identity.Configuration.Identity;

namespace PremiumTeshIdentity.STS.Identity.Configuration.IdentityServer
{
    public class Client : global::IdentityServer4.Models.Client
    {
        public List<Claim> ClientClaims { get; set; } = new List<Claim>();
    }
}






