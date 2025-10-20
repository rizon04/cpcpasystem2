using System.ComponentModel.DataAnnotations;

namespace TestingDemo.Models.Account
{
    public class VerifyPasswordViewModel
    {
        [Required]
        [DataType(DataType.Password)]
        [Display(Name = "Password")]
        public string Password { get; set; } = string.Empty;

        public string? ReturnUrl { get; set; }
    }
}
