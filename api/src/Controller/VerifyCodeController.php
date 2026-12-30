<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\VerifyCodeRequest;
use App\Entity\Consent;
use App\Entity\User;
use App\Enum\ConsentType;
use App\Repository\UserRepository;
use App\Service\EmailCodeService;
use App\Service\WelcomeEmail;
use Doctrine\ORM\EntityManagerInterface;
use Lexik\Bundle\JWTAuthenticationBundle\Services\JWTTokenManagerInterface;
use Gesdinet\JWTRefreshTokenBundle\Generator\RefreshTokenGeneratorInterface;
use Gesdinet\JWTRefreshTokenBundle\Model\RefreshTokenManagerInterface;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Routing\Attribute\Route;

// Étape 2 de la connexion et de l'inscription : un code valide ouvre la session
// Step 2 of sign-in and sign-up: a valid code opens the session
final class VerifyCodeController
{
    // Même durée que le refresh token configuré dans gesdinet_jwt_refresh_token.yaml / Same as the refresh token TTL in gesdinet_jwt_refresh_token.yaml
    private const REFRESH_TTL = 2592000;

    public function __construct(
        private readonly EmailCodeService $codes,
        private readonly WelcomeEmail $welcome,
        private readonly JWTTokenManagerInterface $jwt,
        private readonly RefreshTokenGeneratorInterface $refreshTokens,
        private readonly RefreshTokenManagerInterface $refreshTokenManager,
    ) {
    }

    #[Route('/api/auth/code/verify', name: 'api_auth_code_verify', methods: ['POST'])]
    public function __invoke(
        #[MapRequestPayload] VerifyCodeRequest $payload,
        UserRepository $users,
        EntityManagerInterface $em,
    ): JsonResponse {
        $user = $users->findOneBy(['email' => mb_strtolower($payload->email)]);

        // Même réponse si le compte n'existe pas, est supprimé ou si le code est faux / Same answer if the account is missing, deleted or the code is wrong
        if (!$user instanceof User || null !== $user->getDeletedAt() || !$this->codes->consume($user, $payload->code)) {
            return new JsonResponse(['violations' => [['propertyPath' => 'code', 'message' => 'Code invalide ou expiré. / Invalid or expired code.']]], JsonResponse::HTTP_UNPROCESSABLE_ENTITY);
        }

        // Premier code valide : l'email est vérifié et le mail de bienvenue part / First valid code: email verified and welcome email sent
        if (null === $user->getEmailVerifiedAt()) {
            $user->markEmailVerified(new \DateTimeImmutable());
            $em->flush();

            $newsletter = $em->getRepository(Consent::class)->findOneBy(['user' => $user, 'type' => ConsentType::Newsletter], ['recordedAt' => 'DESC']);
            $this->welcome->send($user, $newsletter instanceof Consent && $newsletter->isAccepted());
        }

        $refresh = $this->refreshTokens->createForUserWithTtl($user, self::REFRESH_TTL);
        $refreshString = $refresh->getRefreshToken();
        $this->refreshTokenManager->save($refresh);

        return new JsonResponse(['token' => $this->jwt->create($user), 'refresh_token' => $refreshString]);
    }
}
