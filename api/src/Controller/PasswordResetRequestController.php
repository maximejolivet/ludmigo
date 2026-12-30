<?php

declare(strict_types=1);

namespace App\Controller;

use App\Dto\PasswordResetRequest;
use App\Entity\PasswordResetToken;
use App\Entity\User;
use App\Repository\UserRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;
use Symfony\Component\Routing\Attribute\Route;

// Envoie un lien de réinitialisation. Réponse identique que le compte existe ou non (pas d'énumération)
// Sends a reset link. Same answer whether or not the account exists (no account enumeration)
final class PasswordResetRequestController
{
    public const MESSAGE = 'Si un compte existe pour cet email, un lien de réinitialisation vient d\'être envoyé. / If an account exists for this email, a reset link has just been sent.';

    public function __construct(
        #[Autowire('%app.web_url%')] private readonly string $webUrl,
        #[Autowire('%app.mail_from%')] private readonly string $mailFrom,
    ) {
    }

    #[Route('/api/auth/password/request', name: 'api_auth_password_request', methods: ['POST'])]
    public function __invoke(
        #[MapRequestPayload] PasswordResetRequest $payload,
        UserRepository $users,
        EntityManagerInterface $em,
        MailerInterface $mailer,
    ): JsonResponse {
        $user = $users->findOneBy(['email' => mb_strtolower($payload->email)]);

        // Compte supprimé : aucun lien / Deleted account: no link
        if ($user instanceof User && null === $user->getDeletedAt()) {
            // Jeton brut dans le lien, seul son empreinte est stockée / Raw token in the link, only its hash is stored
            $token = bin2hex(random_bytes(32));
            $em->persist(new PasswordResetToken($user, hash('sha256', $token)));
            $em->flush();

            $link = rtrim($this->webUrl, '/').'/reinitialiser-mot-de-passe?token='.$token;
            $mailer->send($this->email($user, $link));
        }

        return new JsonResponse(['message' => self::MESSAGE], Response::HTTP_ACCEPTED);
    }

    private function email(User $user, string $link): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from($this->mailFrom)
            ->to($user->getEmail())
            ->subject('Réinitialisation de votre mot de passe Ludmigo / Reset your Ludmigo password')
            ->htmlTemplate('emails/password_reset.html.twig')
            ->textTemplate('emails/password_reset.txt.twig')
            ->context(['link' => $link]);
    }
}
