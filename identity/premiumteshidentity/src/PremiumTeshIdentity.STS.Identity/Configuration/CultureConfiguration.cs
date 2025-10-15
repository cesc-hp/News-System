using System.Collections.Generic;

namespace PremiumTeshIdentity.STS.Identity.Configuration
{
    public class CultureConfiguration
    {
        public static readonly string[] AvailableCultures = { "es", "en", "zh", "fr", "fa", "ru", "sv", "da", "de", "fi" };
        public static readonly string DefaultRequestCulture = "en";

        public List<string> Cultures { get; set; }
        public string DefaultCulture { get; set; } = DefaultRequestCulture;
    }
}






