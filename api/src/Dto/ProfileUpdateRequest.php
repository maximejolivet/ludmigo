<?php

declare(strict_types=1);

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

// Modification du profil : un champ absent (null) reste inchangé ; une ville vide efface la ville
// Profile update: a missing field (null) is left unchanged; an empty city clears it
final class ProfileUpdateRequest
{
    public function __construct(
        #[Assert\Length(min: 3, max: 40)]
        #[Assert\Regex(pattern: '/^[A-Za-z0-9_-]+$/', message: 'Letters, digits, hyphens and underscores only.')]
        public readonly ?string $pseudo = null,
        #[Assert\Length(max: 120)]
        public readonly ?string $city = null,
    ) {
    }
}
