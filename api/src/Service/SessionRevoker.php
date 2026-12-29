<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\RefreshToken;
use App\Entity\User;
use App\Repository\PasswordResetTokenRepository;
use Doctrine\ORM\EntityManagerInterface;

// Révoque toutes les sessions d'un compte : refresh tokens supprimés, liens de réinitialisation brûlés.
// Ne fait pas de flush : l'appelant le fait. À appeler avant tout changement d'email (les refresh tokens y sont liés).
// Revokes all sessions of an account: refresh tokens deleted, reset links burned.
// Does not flush: the caller does. Call it before any email change (refresh tokens are keyed by email).
final class SessionRevoker
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly PasswordResetTokenRepository $resetTokens,
    ) {
    }

    public function revokeAll(User $user): void
    {
        $this->em->createQuery('DELETE FROM '.RefreshToken::class.' r WHERE r.username = :email')
            ->setParameter('email', $user->getUserIdentifier())
            ->execute();

        foreach ($this->resetTokens->findUsableForUser($user) as $pending) {
            $pending->markUsed();
        }
    }
}
