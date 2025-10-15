using System.Collections.Generic;
using PremiumTeshIdentity.Admin.Configuration.Identity;

namespace PremiumTeshIdentity.Admin.Configuration.IdentityServer
{
    public class Client : global::IdentityServer4.Models.Client
    {
        public List<Claim> ClientClaims { get; set; } = new List<Claim>();
    }
}






