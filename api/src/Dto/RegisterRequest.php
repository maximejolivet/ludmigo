<?php

declare(strict_types=1);

namespace App\Dto;

use App\Validator\StrongPassword;
use Symfony\Component\Validator\Constraints as Assert;

// Données d'inscription (voir docs/05_BACKEND_SCHEMA.md, « Validation des données »)
// Sign-up payload (see docs/05_BACKEND_SCHEMA.md, "Data validation")
final class RegisterRequest
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Email]
        #[Assert\Length(max: 180)]
        public readonly string $email = '',

        // 12 à 256 caractères, majuscule, minuscule, chiffre et caractère spécial (voir StrongPassword)
        // 12 to 256 characters, uppercase, lowercase, digit and special character (see StrongPassword)
        #[StrongPassword]
        public readonly string $password = '',
        #[Assert\NotBlank]
        #[Assert\Length(min: 3, max: 40)]
        #[Assert\Regex(pattern: '/^[A-Za-z0-9_-]+$/', message: 'Letters, digits, hyphens and underscores only.')]
        public readonly string $pseudo = '',
        // Acceptation des CGU et de la politique de confidentialité, obligatoire / Terms and privacy policy acceptance, required
        #[Assert\IsTrue(message: 'You must accept the terms to sign up.')]
        public readonly bool $acceptTerms = false,
        // Newsletter facultative ; le refus est aussi enregistré / Optional newsletter; a refusal is recorded too
        public readonly bool $acceptNewsletter = false,
        // Âge d'au moins 15 ans, ou accord parental / At least 15 years old, or parental consent
        #[Assert\IsTrue(message: 'You must confirm you are 15 or older, or have parental consent.')]
        public readonly bool $acceptAge = false,
    ) {
    }
}
