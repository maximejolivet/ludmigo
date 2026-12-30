<?php

declare(strict_types=1);

namespace App\Entity;

use App\Repository\EmailCodeRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Bridge\Doctrine\Types\UuidType;
use Symfony\Component\Uid\Uuid;

// Code à 6 chiffres envoyé par email : valable 10 min, 5 essais, stocké haché (HMAC)
// 6-digit code sent by email: valid for 10 min, 5 attempts, stored hashed (HMAC)
#[ORM\Entity(repositoryClass: EmailCodeRepository::class)]
#[ORM\Table(name: 'email_code')]
class EmailCode
{
    public const TTL = 600;
    public const MAX_ATTEMPTS = 5;

    #[ORM\Id]
    #[ORM\Column(type: UuidType::NAME, unique: true)]
    private Uuid $id;

    #[ORM\ManyToOne(targetEntity: User::class)]
    #[ORM\JoinColumn(nullable: false, onDelete: 'CASCADE')]
    private User $user;

    #[ORM\Column(length: 64)]
    private string $codeHash;

    #[ORM\Column(type: Types::DATETIME_IMMUTABLE)]
    private \DateTimeImmutable $expiresAt;

    #[ORM\Column(type: Types::SMALLINT)]
    private int $attempts = 0;

    #[ORM\Column(type: Types::DATETIME_IMMUTABLE, nullable: true)]
    private ?\DateTimeImmutable $usedAt = null;

    public function __construct(User $user, string $codeHash, \DateTimeImmutable $now)
    {
        $this->id = Uuid::v7();
        $this->user = $user;
        $this->codeHash = $codeHash;
        $this->expiresAt = $now->modify('+'.self::TTL.' seconds');
    }

    public function getId(): Uuid
    {
        return $this->id;
    }

    public function getUser(): User
    {
        return $this->user;
    }

    public function getCodeHash(): string
    {
        return $this->codeHash;
    }

    public function getAttempts(): int
    {
        return $this->attempts;
    }

    // Utilisable : non consommé, non expiré, essais restants / Usable: not consumed, not expired, attempts left
    public function isUsable(\DateTimeImmutable $now): bool
    {
        return null === $this->usedAt && $this->expiresAt > $now && $this->attempts < self::MAX_ATTEMPTS;
    }

    public function registerAttempt(): void
    {
        ++$this->attempts;
    }

    public function markUsed(\DateTimeImmutable $now): void
    {
        $this->usedAt = $now;
    }
}
