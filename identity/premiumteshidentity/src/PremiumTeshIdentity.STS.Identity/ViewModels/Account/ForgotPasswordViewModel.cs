using PremiumTeshIdentity.STS.Identity.Configuration;
using System.ComponentModel.DataAnnotations;
using PremiumTeshIdentity.Shared.Configuration.Identity;

namespace PremiumTeshIdentity.STS.Identity.ViewModels.Account
{
    public class ForgotPasswordViewModel
    {
        [Required]
        public LoginResolutionPolicy? Policy { get; set; }
        //[Required]
        [EmailAddress]
        public string Email { get; set; }

        public string Username { get; set; }
    }
}






