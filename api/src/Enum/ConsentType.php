<?php

declare(strict_types=1);

namespace App\Enum;

// Type de consentement / Consent type
enum ConsentType: string
{
    case Rgpd = 'rgpd';
    case Newsletter = 'newsletter';
}
