<?php

declare(strict_types=1);

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

// Suppression du compte : le mot de passe est redemandé / Account deletion: the password is asked again
final class AccountDeleteRequest
{
    public function __construct(
        #[Assert\NotBlank]
        public readonly string $password = '',
    ) {
    }
}
