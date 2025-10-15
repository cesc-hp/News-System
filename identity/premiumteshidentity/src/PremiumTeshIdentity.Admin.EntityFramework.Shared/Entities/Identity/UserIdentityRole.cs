using Microsoft.AspNetCore.Identity;
using System.Collections.Generic;

namespace PremiumTeshIdentity.Admin.EntityFramework.Shared.Entities.Identity
{
	public class UserIdentityRole : IdentityRole
	{
		public string ApplicationName { get ; set ;}
	}
}





