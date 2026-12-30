<?php

declare(strict_types=1);

namespace App\Service;

use App\Entity\EmailCode;
use App\Entity\User;
use App\Repository\EmailCodeRepository;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\Mailer\MailerInterface;
use Symfony\Bridge\Twig\Mime\TemplatedEmail;

// Double vérification par code email : émission, envoi et consommation d'un code à 6 chiffres.
// Un seul code est actif à la fois. Le code n'est jamais journalisé ni stocké en clair.
// Email code double verification: issue, send and consume a 6-digit code.
// Only one code is active at a time. The code is never logged nor stored in clear.
final class EmailCodeService
{
    public function __construct(
        private readonly EntityManagerInterface $em,
        private readonly EmailCodeRepository $codes,
        private readonly MailerInterface $mailer,
        #[Autowire('%app.mail_from%')] private readonly string $mailFrom,
        #[Autowire('%kernel.secret%')] private readonly string $secret,
    ) {
    }

    // Invalide les anciens codes, puis envoie un nouveau / Invalidates old codes, then sends a new one
    // Une erreur d'envoi remonte à l'appelant / A sending error is thrown to the caller
    public function sendNew(User $user): void
    {
        $now = new \DateTimeImmutable();
        foreach ($this->codes->findPendingFor($user) as $old) {
            $old->markUsed($now);
        }

        $code = (string) random_int(100000, 999999);
        $this->em->persist(new EmailCode($user, $this->hash($code), $now));
        $this->em->flush();

        $this->mailer->send($this->build($user, $code));
    }

    // Vrai si le code est le bon ; chaque mauvaise tentative compte / True if the code is right; each wrong try counts
    public function consume(User $user, string $code): bool
    {
        $now = new \DateTimeImmutable();
        $current = $this->codes->findPendingFor($user)[0] ?? null;
        if (null === $current || !$current->isUsable($now)) {
            return false;
        }

        $current->registerAttempt();
        if (!hash_equals($current->getCodeHash(), $this->hash($code))) {
            $this->em->flush();

            return false;
        }

        $current->markUsed($now);
        $this->em->flush();

        return true;
    }

    private function hash(string $code): string
    {
        return hash_hmac('sha256', $code, $this->secret);
    }

    private function build(User $user, string $code): TemplatedEmail
    {
        return (new TemplatedEmail())
            ->from($this->mailFrom)
            ->to($user->getEmail())
            ->subject('Votre code de vérification Ludmigo / Your Ludmigo verification code')
            ->htmlTemplate('emails/code.html.twig')
            ->textTemplate('emails/code.txt.twig')
            ->context(['code' => $code, 'validity' => 10]);
    }
}
