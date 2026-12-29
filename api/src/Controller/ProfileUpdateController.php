<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\ProfileUpdateRequest;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;
use Symfony\Component\Validator\Validator\ValidatorInterface;

// Modification du profil (E1-S3) : pseudo et ville, uniquement pour soi-même
// Profile update (E1-S3): pseudo and city, only for oneself
final class ProfileUpdateController
{
    #[Route('/api/me', name: 'api_me_update', methods: ['PATCH'])]
    public function __invoke(
        #[CurrentUser] User $user,
        #[MapRequestPayload] ProfileUpdateRequest $payload,
        ValidatorInterface $validator,
        EntityManagerInterface $em,
    ): JsonResponse {
        if (null !== $payload->pseudo) {
            $user->setPseudo($payload->pseudo);
        }
        if (null !== $payload->city) {
            $city = trim($payload->city);
            $user->setCity('' === $city ? null : $city);
        }

        // Unicité du pseudo et règles de l'entité, avant tout enregistrement / Pseudo uniqueness and entity rules, before saving
        $violations = $validator->validate($user);
        if (\count($violations) > 0) {
            $items = [];
            foreach ($violations as $violation) {
                $items[] = ['propertyPath' => $violation->getPropertyPath(), 'message' => $violation->getMessage()];
            }

            return new JsonResponse(['violations' => $items], Response::HTTP_UNPROCESSABLE_ENTITY);
        }

        $em->flush();

        return new JsonResponse([
            'id' => (string) $user->getId(),
            'email' => $user->getEmail(),
            'pseudo' => $user->getPseudo(),
            'city' => $user->getCity(),
        ]);
    }
}
