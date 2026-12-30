<?php

declare(strict_types=1);

namespace App\Validator;

use Symfony\Component\Validator\Constraints as Assert;

// Règle du mot de passe, partagée par l'inscription, la réinitialisation et le changement de mot de passe :
// 12 à 256 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial
// Password rule shared by sign-up, reset and password change:
// 12 to 256 characters, one uppercase, one lowercase, one digit and one special character
#[\Attribute(\Attribute::TARGET_PROPERTY | \Attribute::TARGET_PARAMETER)]
final class StrongPassword extends Assert\Compound
{
    protected function getConstraints(array $options): array
    {
        return [
            new Assert\NotBlank(),
            new Assert\Length(min: 12, max: 256),
            new Assert\Regex(pattern: '/\p{Lu}/u', message: 'The password must contain an uppercase letter.'),
            new Assert\Regex(pattern: '/\p{Ll}/u', message: 'The password must contain a lowercase letter.'),
            new Assert\Regex(pattern: '/\d/', message: 'The password must contain a digit.'),
            new Assert\Regex(pattern: '/[^\p{L}\p{N}]/u', message: 'The password must contain a special character.'),
        ];
    }
}
