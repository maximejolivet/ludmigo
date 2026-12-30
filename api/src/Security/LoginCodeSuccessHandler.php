<?php

declare(strict_types=1);

namespace App\Security;

use App\Entity\User;
use App\Service\EmailCodeService;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Security\Core\Authentication\Token\TokenInterface;
use Symfony\Component\Security\Http\Authentication\AuthenticationSuccessHandlerInterface;

// Mot de passe correct : on envoie un code au lieu de renvoyer les jetons (étape 2 : /api/auth/code/verify)
// Correct password: a code is sent instead of returning tokens (step 2: /api/auth/code/verify)
final class LoginCodeSuccessHandler implements AuthenticationSuccessHandlerInterface
{
    public function __construct(private readonly EmailCodeService $codes)
    {
    }

    public function onAuthenticationSuccess(Request $request, TokenInterface $token): Response
    {
        $user = $token->getUser();
        \assert($user instanceof User);

        try {
            $this->codes->sendNew($user);
        } catch (TransportExceptionInterface) {
            // Pas de détail dans la réponse, l'adresse n'est pas journalisée / No detail in the response, address not logged
            return new JsonResponse(['message' => "Le code n'a pas pu être envoyé, réessayez. / The code could not be sent, try again."], Response::HTTP_SERVICE_UNAVAILABLE);
        }

        return new JsonResponse(['status' => 'code_sent'], Response::HTTP_ACCEPTED);
    }
}
