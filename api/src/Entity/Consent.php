<?php

declare(strict_types=1);

namespace App\Entity;

use App\Enum\ConsentType;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Bridge\Doctrine\Types\UuidType;
use Symfony\Component\Uid\Uuid;

// Preuve de consentement RGPD ou newsletter : version du texte et date conservées / GDPR or newsletter consent proof: text version and date kept
// Une ligne est ajoutée à chaque choix, accord ou retrait, jamais modifiée
// A row is added for each choice, grant or withdrawal, never updated
#[ORM\Entity]
#[ORM\Table(name: 'consent')]
class Consent
{
    // Version des textes à l'inscription / Version of the texts shown at sign-up
    public const TERMS_VERSION = '2026-12-26';

    #[ORM\Id]
    #[ORM\Column(type: UuidType::NAME, unique: true)]
    private Uuid $id;

    #[ORM\ManyToOne]
    #[ORM\JoinColumn(nullable: false)]
    private User $user;

    #[ORM\Column(length: 20, enumType: ConsentType::class)]
    private ConsentType $type;

    #[ORM\Column(length: 20)]
    private string $termsVersion;

    #[ORM\Column]
    private bool $accepted;

    #[ORM\Column(name: 'recorded_at', type: 'datetime_immutable')]
    private \DateTimeImmutable $recordedAt;

    public function __construct(User $user, ConsentType $type, bool $accepted, string $termsVersion = self::TERMS_VERSION)
    {
        $this->id = Uuid::v7();
        $this->user = $user;
        $this->type = $type;
        $this->accepted = $accepted;
        $this->termsVersion = $termsVersion;
        $this->recordedAt = new \DateTimeImmutable();
    }

    public function getId(): Uuid
    {
        return $this->id;
    }

    public function getUser(): User
    {
        return $this->user;
    }

    public function getType(): ConsentType
    {
        return $this->type;
    }

    public function getTermsVersion(): string
    {
        return $this->termsVersion;
    }

    public function isAccepted(): bool
    {
        return $this->accepted;
    }

    public function getRecordedAt(): \DateTimeImmutable
    {
        return $this->recordedAt;
    }
}
