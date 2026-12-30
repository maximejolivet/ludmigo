<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\PasswordResetConfirm;
use App\Repository\PasswordResetTokenRepository;
use App\Service\SessionRevoker;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;

// Change le mot de passe avec un jeton valide, puis révoque toutes les sessions du compte
// Changes the password with a valid token, then revokes all the account's sessions
final class PasswordResetConfirmController
{
    public function __construct(private readonly SessionRevoker $sessions)
    {
    }

    #[Route('/api/auth/password/reset', name: 'api_auth_password_reset', methods: ['POST'])]
    public function __invoke(
        #[MapRequestPayload] PasswordResetConfirm $payload,
        PasswordResetTokenRepository $tokens,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $em,
    ): JsonResponse {
        $reset = $tokens->findOneBy(['tokenHash' => hash('sha256', $payload->token)]);
        $user = $reset?->getUser();

        if (null === $reset || !$reset->isUsable(new \DateTimeImmutable()) || null !== $user->getDeletedAt()) {
            return new JsonResponse(['violations' => [[
                'propertyPath' => 'token',
                'message' => 'This link is invalid or has expired. / Ce lien est invalide ou a expiré.',
            ]]], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $user->setPassword($hasher->hashPassword($user, $payload->password));
        $reset->markUsed();
        // Toutes les sessions du compte sont révoquées / All the account's sessions are revoked
        $this->sessions->revokeAll($user);

        $em->flush();

        return new JsonResponse(null, Response::HTTP_NO_CONTENT);
    }
}
