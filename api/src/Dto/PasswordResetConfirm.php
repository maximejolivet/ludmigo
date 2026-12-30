<?php

declare(strict_types=1);

namespace App\Dto;

use App\Validator\StrongPassword;
use Symfony\Component\Validator\Constraints as Assert;

// Nouveau mot de passe avec le jeton reçu par email / New password with the token received by email
// Mêmes règles que l'inscription (voir RegisterRequest) / Same rules as sign-up (see RegisterRequest)
final class PasswordResetConfirm
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Length(max: 128)]
        public readonly string $token = '',
        #[StrongPassword]
        public readonly string $password = '',
    ) {
    }
}
