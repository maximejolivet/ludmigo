<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\PasswordChangeRequest;
use App\Entity\User;
use App\Service\SessionRevoker;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

// Changement de mot de passe (E1-S1) : exige l'ancien, puis révoque toutes les sessions
// Password change (E1-S1): requires the current one, then revokes all sessions
final class PasswordChangeController
{
    public function __construct(private readonly SessionRevoker $sessions)
    {
    }

    #[Route('/api/me/password', name: 'api_me_password', methods: ['POST'])]
    public function __invoke(
        #[CurrentUser] User $user,
        #[MapRequestPayload] PasswordChangeRequest $payload,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $em,
    ): JsonResponse {
        if (!$hasher->isPasswordValid($user, $payload->currentPassword)) {
            return new JsonResponse(['violations' => [[
                'propertyPath' => 'currentPassword',
                'message' => 'The current password is incorrect.',
            ]]], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $user->setPassword($hasher->hashPassword($user, $payload->newPassword));
        // Tous les appareils sont déconnectés, y compris celui-ci : il faut se reconnecter
        // Every device is signed out, this one included: sign in again
        $this->sessions->revokeAll($user);
        $em->flush();

        return new JsonResponse(null, Response::HTTP_NO_CONTENT);
    }
}
