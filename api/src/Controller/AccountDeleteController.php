<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\AccountDeleteRequest;
use App\Entity\User;
use App\Service\SessionRevoker;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

// Suppression du compte (E1-S4, RGPD) : anonymisation, pas de suppression physique. Les preuves de consentement
// sont conservées (docs/05_BACKEND_SCHEMA.md). Le mot de passe est redemandé.
// Account deletion (E1-S4, GDPR): anonymisation, not a physical delete. Consent proofs are kept
// (docs/05_BACKEND_SCHEMA.md). The password is asked again.
final class AccountDeleteController
{
    public function __construct(private readonly SessionRevoker $sessions)
    {
    }

    #[Route('/api/me', name: 'api_me_delete', methods: ['DELETE'])]
    public function __invoke(
        #[CurrentUser] User $user,
        #[MapRequestPayload] AccountDeleteRequest $payload,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $em,
    ): JsonResponse {
        if (!$hasher->isPasswordValid($user, $payload->password)) {
            return new JsonResponse(['violations' => [[
                'propertyPath' => 'password',
                'message' => 'The password is incorrect.',
            ]]], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Avant de changer l'email : les refresh tokens y sont liés / Before changing the email: refresh tokens are keyed by it
        $this->sessions->revokeAll($user);

        // Identifiants uniques mais sans lien avec la personne, mot de passe impossible à deviner
        // Unique identifiers with no link to the person; an unguessable password
        $short = substr(str_replace('-', '', $user->getId()->toRfc4122()), 0, 12);
        $user
            ->setEmail('deleted-'.$user->getId()->toRfc4122().'@deleted.invalid')
            ->setPseudo('supprime-'.$short)
            ->setCity(null)
            ->setPassword($hasher->hashPassword($user, bin2hex(random_bytes(32))))
            ->markDeleted();

        $em->flush();

        return new JsonResponse(null, Response::HTTP_NO_CONTENT);
    }
}
