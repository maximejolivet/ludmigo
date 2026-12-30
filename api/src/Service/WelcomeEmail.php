<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\User;
use Psr\Log\LoggerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\Exception\TransportExceptionInterface;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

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

    private function build(User $user, bool $newsletter): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from($this->mailFrom)
            ->to($user->getEmail())
            ->subject('Bienvenue sur Ludmigo / Welcome to Ludmigo')
            ->htmlTemplate('emails/welcome.html.twig')
            ->textTemplate('emails/welcome.txt.twig')
            ->context(['pseudo' => $user->getPseudo(), 'newsletter' => $newsletter]);
    }
}
