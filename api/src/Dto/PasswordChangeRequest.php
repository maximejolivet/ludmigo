<?php

declare(strict_types=1);

namespace App\Dto;

use App\Validator\StrongPassword;
use Symfony\Component\Validator\Constraints as Assert;

// Changement de mot de passe : l'ancien est exigé / Password change: the current one is required
final class PasswordChangeRequest
{
    public function __construct(
        #[Assert\NotBlank]
        public readonly string $currentPassword = '',
        #[StrongPassword]
        public readonly string $newPassword = '',
    ) {
    }
}
