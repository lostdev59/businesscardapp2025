using BusinessCardApp.Server.DTOs;
using FluentValidation;

namespace BusinessCardApp.Server.Validators
{
    public class BusinessCardCreateValidator : AbstractValidator<BusinessCardCreateDto>
    {
        public BusinessCardCreateValidator()
        {
            RuleFor(x => x.Name)
                .NotEmpty().WithMessage("Name is required.")
                .MaximumLength(100).WithMessage("Name cannot exceed 100 characters.");

            RuleFor(x => x.Gender)
                .NotEmpty().WithMessage("Gender is required.")
                .Must(g => g == "Male" || g == "Female" || g == "Other")
                .WithMessage("Gender must be 'Male', 'Female', or 'Other'.");

            RuleFor(x => x.DateOfBirth)
                .NotEmpty().WithMessage("Date of birth is required.")
                .LessThan(DateTime.Now).WithMessage("Date of birth must be in the past.");

            RuleFor(x => x.Email)
                .NotEmpty().WithMessage("Email is required.")
                .EmailAddress().WithMessage("Email must be valid.");

            RuleFor(x => x.Phone)
                .NotEmpty().WithMessage("Phone number is required.")
                .Matches(@"^\+962(77|78|79)\d{7}$").WithMessage("Phone must be a valid Jordanian mobile number (e.g. +96277xxxxxxx, +96278xxxxxxx, or +96279xxxxxxx).")
                .MaximumLength(20).WithMessage("Phone number too long.");

            RuleFor(x => x.PhotoBase64)
                .Must(BeValidBase64OrNull).WithMessage("Photo must be valid Base64 string.")
                .Must(BeUnder1MB).WithMessage("Photo must not exceed 1 MB.");

            RuleFor(x => x.Address)
                .MaximumLength(200).WithMessage("Address cannot exceed 200 characters.");
        }

        private bool BeValidBase64OrNull(string? photoBase64)
        {
            if (string.IsNullOrEmpty(photoBase64)) return true;

            try
            {
                Convert.FromBase64String(photoBase64);
                return true;
            }
            catch
            {
                return false;
            }
        }

        private bool BeUnder1MB(string? photoBase64)
        {
            if (string.IsNullOrEmpty(photoBase64)) return true;

            var bytes = Convert.FromBase64String(photoBase64);
            return bytes.Length <= 1000000;
        }
    }
}
