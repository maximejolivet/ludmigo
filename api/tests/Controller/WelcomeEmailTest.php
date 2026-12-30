<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\MailerAssertionsTrait;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Mime\Email;

// Inscription : un code part par email ; le mail de bienvenue ne part qu'à la vérification du code (E1-S2)
// Sign-up: a code is emailed; the welcome email is sent only once the code is verified (E1-S2)
final class WelcomeEmailTest extends WebTestCase
{
    use EmailCodeSignInTrait;
    use MailerAssertionsTrait;

    private const CODE_SUBJECT = 'Votre code de vérification Ludmigo / Your Ludmigo verification code';
    private const WELCOME_SUBJECT = 'Bienvenue sur Ludmigo / Welcome to Ludmigo';

    private KernelBrowser $client;

    protected function setUp(): void
    {
        $this->client = static::createClient();
        $connection = static::getContainer()->get(EntityManagerInterface::class)->getConnection();
        $connection->executeStatement('DELETE FROM email_code');
        $connection->executeStatement('DELETE FROM password_reset_token');
        $connection->executeStatement('DELETE FROM refresh_token');
        $connection->executeStatement('DELETE FROM consent');
        $connection->executeStatement('DELETE FROM user');
    }

    private function register(bool $newsletter): void
    {
        $this->client->request('POST', '/api/auth/register', server: ['CONTENT_TYPE' => 'application/json'], content: json_encode([
            'email' => 'ada@example.com',
            'password' => 'Correct-horse-1',
            'pseudo' => 'ada',
            'acceptTerms' => true, 'acceptAge' => true,
            'acceptNewsletter' => $newsletter,
        ], \JSON_THROW_ON_ERROR));
        $this->assertResponseStatusCodeSame(201);
    }

    private function verifyCodeFromEmail(): void
    {
        $this->client->request('POST', '/api/auth/code/verify', server: ['CONTENT_TYPE' => 'application/json'], content: json_encode([
            'email' => 'ada@example.com',
            'code' => $this->codeFromTestEmail(),
        ], \JSON_THROW_ON_ERROR));
        $this->assertResponseIsSuccessful();
    }

    // À l'inscription, seul le code part : pas encore de bienvenue
    // At sign-up only the code is sent: no welcome yet
    public function testSignUpSendsOnlyTheCode(): void
    {
        $this->register(true);

        $this->assertEmailCount(1);
        $message = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $message);
        $this->assertSame(self::CODE_SUBJECT, $message->getSubject());
    }

    // Une fois le code validé, le mail de bienvenue reprend le choix newsletter accepté
    // Once the code is verified, the welcome email restates the accepted newsletter choice
    public function testWelcomeEmailStatesAcceptedNewsletter(): void
    {
        $this->register(true);
        $this->verifyCodeFromEmail();

        $message = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $message);
        $this->assertSame(self::WELCOME_SUBJECT, $message->getSubject());
        $body = (string) $message->getTextBody();
        $this->assertStringContainsString('Vous avez choisi de recevoir la newsletter.', $body);
        $this->assertStringContainsString('You chose to receive the newsletter.', $body);
        $this->assertStringNotContainsString('Correct-horse-1', $body);
    }

    // Sans newsletter, le texte le dit clairement
    // Without the newsletter, the text says so clearly
    public function testWelcomeEmailStatesRefusedNewsletter(): void
    {
        $this->register(false);
        $this->verifyCodeFromEmail();

        $message = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $message);
        $body = (string) $message->getTextBody();
        $this->assertStringContainsString("Vous n'avez pas choisi de recevoir la newsletter", $body);
        $this->assertStringContainsString('You did not choose to receive the newsletter', $body);
    }
}
