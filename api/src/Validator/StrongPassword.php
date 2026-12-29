<?php

declare(strict_types=1);

namespace App\Validator;

use Symfony\Component\Validator\Constraints as Assert;

// Règle du mot de passe, partagée par l'inscription, la réinitialisation et le changement de mot de passe
// (voir docs/05_BACKEND_SCHEMA.md) : 12 caractères minimum, au moins une lettre et un chiffre
// Password rule shared by sign-up, reset and password change (see docs/05_BACKEND_SCHEMA.md):
// 12 characters minimum, at least one letter and one digit
#[\Attribute(\Attribute::TARGET_PROPERTY | \Attribute::TARGET_PARAMETER)]
final class StrongPassword extends Assert\Compound
{
    protected function getConstraints(array $options): array
    {
        return [
            new Assert\NotBlank(),
            new Assert\Length(min: 12, max: 4096),
            new Assert\Regex(pattern: '/\p{L}/u', message: 'The password must contain at least one letter.'),
            new Assert\Regex(pattern: '/\d/', message: 'The password must contain at least one digit.'),
        ];
    }
}
