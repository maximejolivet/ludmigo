<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\PasswordResetToken;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/** @extends ServiceEntityRepository<PasswordResetToken> */
class PasswordResetTokenRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, PasswordResetToken::class);
    }

    // Jetons encore utilisables d'un compte / Still usable tokens of an account
    /** @return list<PasswordResetToken> */
    public function findUsableForUser(User $user): array
    {
        return $this->createQueryBuilder('t')
            ->andWhere('t.user = :user')
            ->andWhere('t.usedAt IS NULL')
            ->andWhere('t.expiresAt > :now')
            // Identifiant avec son type : lier l'entité ne retrouve pas les lignes / Id with its type: binding the entity finds no rows
            ->setParameter('user', $user->getId(), 'uuid')
            ->setParameter('now', new \DateTimeImmutable())
            ->getQuery()
            ->getResult();
    }
}
