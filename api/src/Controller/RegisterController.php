<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\RegisterRequest;
use App\Entity\Consent;
use App\Entity\User;
use App\Enum\ConsentType;
use App\Service\EmailCodeService;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\ConstraintViolationListInterface;
use Symfony\Component\Validator\Validator\ValidatorInterface;

// Inscription : crée un compte avec le rôle ROLE_USER (jamais ROLE_ADMIN)
// Sign-up: creates an account with ROLE_USER (never ROLE_ADMIN)
final class RegisterController
{
    public function __construct(private readonly EmailCodeService $codes)
    {
    }

    #[Route('/api/auth/register', name: 'api_auth_register', methods: ['POST'])]
    public function __invoke(
        #[MapRequestPayload] RegisterRequest $payload,
        ValidatorInterface $validator,
        UserPasswordHasherInterface $hasher,
        EntityManagerInterface $em,
    ): JsonResponse {
        $user = (new User())
            ->setEmail($payload->email)
            ->setPseudo($payload->pseudo);

        // Unicité de l'email et du pseudo / Email and pseudo uniqueness
        $violations = $validator->validate($user);
        if (\count($violations) > 0) {
            return $this->violations($violations);
        }

        $user->setPassword($hasher->hashPassword($user, $payload->password));
        $em->persist($user);
        // Preuve RGPD et choix newsletter, chacun avec la version du texte / GDPR proof and newsletter choice, each with the text version
        $em->persist(new Consent($user, ConsentType::Rgpd, $payload->acceptTerms));
        $em->persist(new Consent($user, ConsentType::Newsletter, $payload->acceptNewsletter));
        $em->persist(new Consent($user, ConsentType::Age, $payload->acceptAge));
        $em->flush();

        // Le compte ne s'ouvre qu'après le code reçu par email / The account opens only after the code received by email
        try {
            $this->codes->sendNew($user);
        } catch (TransportExceptionInterface) {
            // Le code se redemande à la connexion / The code can be requested again at sign-in
        }

        return new JsonResponse([
            'id' => (string) $user->getId(),
            'email' => $user->getEmail(),
            'pseudo' => $user->getPseudo(),
            'verification' => 'email_code',
        ], Response::HTTP_CREATED);
    }

    private function violations(ConstraintViolationListInterface $violations): JsonResponse
    {
        $items = [];
        foreach ($violations as $violation) {
            $items[] = ['propertyPath' => $violation->getPropertyPath(), 'message' => $violation->getMessage()];
        }

        return new JsonResponse(['violations' => $items], Response::HTTP_UNPROCESSABLE_ENTITY);
    }
}
