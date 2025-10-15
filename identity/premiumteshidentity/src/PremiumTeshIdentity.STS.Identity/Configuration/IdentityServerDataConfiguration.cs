using IdentityServer4.Models;
using System.Collections.Generic;
using Client = PremiumTeshIdentity.STS.Identity.Configuration.IdentityServer.Client;

namespace PremiumTeshIdentity.STS.Identity.Configuration
{
    public class IdentityServerDataConfiguration
    {
        public List<Client> Clients { get; set; } = new List<Client>();
        public List<IdentityResource> IdentityResources { get; set; } = new List<IdentityResource>();
        public List<ApiResource> ApiResources { get; set; } = new List<ApiResource>();
    }
}






