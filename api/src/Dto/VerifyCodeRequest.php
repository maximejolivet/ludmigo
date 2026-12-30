<?php

declare(strict_types=1);

namespace App\Dto;

use Symfony\Component\Validator\Constraints as Assert;

// Saisie du code reçu par email / The code received by email
final class VerifyCodeRequest
{
    public function __construct(
        #[Assert\NotBlank]
        #[Assert\Email]
        #[Assert\Length(max: 180)]
        public readonly string $email = '',
        #[Assert\NotBlank]
        #[Assert\Regex(pattern: '/^\d{6}$/', message: 'Six digits expected.')]
        public readonly string $code = '',
    ) {
    }
}
