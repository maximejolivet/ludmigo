<?php

declare(strict_types=1);

namespace App\Enum;

// Type de consentement / Consent type
enum ConsentType: string
{
    case Rgpd = 'rgpd';
    case Newsletter = 'newsletter';
    // Âge minimum de 15 ans ou accord parental / Minimum age of 15 or parental consent
    case Age = 'age';
}
