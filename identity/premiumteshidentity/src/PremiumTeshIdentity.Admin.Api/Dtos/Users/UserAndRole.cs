using Skoruba.IdentityServer4.Admin.BusinessLogic.Identity.Dtos.Identity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using PremiumTeshIdentity.Shared.Dtos.Identity;

namespace PremiumTeshIdentity.Admin.Api.Dtos.Users
{
    public class UserAndRole<TKey> : UserDto<TKey>
    {
        public List<IdentityRoleDto> Roles { get; set; }
        // public TKey RoleId { get; set; }
        // public TKey OldRoleId { get; set; }
    }
}
