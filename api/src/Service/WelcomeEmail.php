<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Component\Mime\Email;

// Email de bienvenue envoyé à l'inscription (E1-S2) : il rappelle le choix newsletter fait à l'inscription.
// Un échec d'envoi n'annule pas l'inscription. L'adresse email n'est jamais journalisée.
// Welcome email sent at sign-up (E1-S2): it restates the newsletter choice made at sign-up.
// A sending failure does not cancel the sign-up. The email address is never logged.
final class WelcomeEmail
{
    public function __construct(
        private readonly MailerInterface $mailer,
        #[Autowire('%app.mail_from%')] private readonly string $mailFrom,
        private readonly LoggerInterface $logger,
    ) {
    }

    public function send(User $user, bool $newsletter): void
    {
        try {
            $this->mailer->send($this->build($user, $newsletter));
        } catch (TransportExceptionInterface $e) {
            $this->logger->error('Welcome email not sent', ['user' => (string) $user->getId(), 'exception' => $e::class]);
        }
    }

    private function build(User $user, bool $newsletter): Email
    {
        $pseudo = $user->getPseudo();
        [$choiceFr, $choiceEn] = $newsletter
            ? ['Vous avez choisi de recevoir la newsletter.', 'You chose to receive the newsletter.']
            : ["Vous n'avez pas choisi de recevoir la newsletter : vous ne recevrez que les messages liés à votre compte.", 'You did not choose to receive the newsletter: you will only get messages about your account.'];

        return (new Email())
            ->from($this->mailFrom)
            ->to($user->getEmail())
            ->subject('Bienvenue sur Ludmigo / Welcome to Ludmigo')
            ->text(implode("\n", [
                "Bonjour $pseudo,",
                '',
                'Votre compte Ludmigo est créé.',
                $choiceFr,
                'Vous pouvez à tout moment modifier votre profil et exporter vos données depuis votre compte.',
                '',
                '---',
                '',
                "Hello $pseudo,",
                '',
                'Your Ludmigo account is created.',
                $choiceEn,
                'You can change your profile and export your data at any time from your account.',
            ]));
    }
}
