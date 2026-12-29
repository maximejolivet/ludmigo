<?php

declare(strict_types=1);

namespace App\Controller;

use App\Entity\Consent;
use App\Entity\User;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Security\Http\Attribute\CurrentUser;

// Export des données personnelles au format JSON (E1-S4, RGPD) : profil et consentements. Jamais le mot de passe.
// Personal data export as JSON (E1-S4, GDPR): profile and consents. Never the password.
// Les autres données (participations, avis, favoris) arriveront avec leurs épiques.
// Other data (meetups, reviews, favourites) will come with their epics.
final class AccountExportController
{
    #[Route('/api/me/export', name: 'api_me_export', methods: ['GET'])]
    public function __invoke(#[CurrentUser] User $user, EntityManagerInterface $em): JsonResponse
    {
        $consents = $em->getRepository(Consent::class)->findBy(['user' => $user], ['recordedAt' => 'ASC']);

        $response = new JsonResponse([
            'exportedAt' => (new \DateTimeImmutable())->format(\DATE_ATOM),
            'profile' => [
                'id' => (string) $user->getId(),
                'email' => $user->getEmail(),
                'pseudo' => $user->getPseudo(),
                'city' => $user->getCity(),
                'createdAt' => $user->getCreatedAt()->format(\DATE_ATOM),
            ],
            'consents' => array_map(static fn (Consent $c): array => [
                'type' => $c->getType()->value,
                'accepted' => $c->isAccepted(),
                'termsVersion' => $c->getTermsVersion(),
                'recordedAt' => $c->getRecordedAt()->format(\DATE_ATOM),
            ], $consents),
        ]);
        $response->headers->set('Content-Disposition', 'attachment; filename="ludmigo-export.json"');

        return $response;
    }
}
