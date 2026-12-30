<?php

declare(strict_types=1);

namespace App\Repository;

use App\Entity\EmailCode;
use App\Entity\User;
use Doctrine\Bundle\DoctrineBundle\Repository\ServiceEntityRepository;
use Doctrine\Persistence\ManagerRegistry;

/** @extends ServiceEntityRepository<EmailCode> */
final class EmailCodeRepository extends ServiceEntityRepository
{
    public function __construct(ManagerRegistry $registry)
    {
        parent::__construct($registry, EmailCode::class);
    }

    // Codes non consommés, du plus récent au plus ancien / Unused codes, newest first
    /** @return list<EmailCode> */
    public function findPendingFor(User $user): array
    {
        return $this->createQueryBuilder('c')
            ->andWhere('c.user = :user')->andWhere('c.usedAt IS NULL')
            // L'identifiant est passé avec son type : lier l'entité ne retrouve pas les lignes / The id is passed with its type: binding the entity finds no rows
            ->setParameter('user', $user->getId(), 'uuid')
            ->orderBy('c.expiresAt', 'DESC')
            ->getQuery()->getResult();
    }
}
