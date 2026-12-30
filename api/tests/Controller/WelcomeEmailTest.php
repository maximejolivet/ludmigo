<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\MailerAssertionsTrait;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Mime\Email;

// Email de bienvenue à l'inscription (E1-S2) : il reflète le choix newsletter (nécessite la base ludmigo_test)
// Welcome email at sign-up (E1-S2): it reflects the newsletter choice (needs the ludmigo_test database)
final class WelcomeEmailTest extends WebTestCase
{
    use MailerAssertionsTrait;

    private KernelBrowser $client;

    protected function setUp(): void
    {
        $this->client = static::createClient();
        $connection = static::getContainer()->get(EntityManagerInterface::class)->getConnection();
        $connection->executeStatement('DELETE FROM password_reset_token');
        $connection->executeStatement('DELETE FROM refresh_token');
        $connection->executeStatement('DELETE FROM consent');
        $connection->executeStatement('DELETE FROM user');
    }

    private function register(bool $newsletter): void
    {
        $this->client->request('POST', '/api/auth/register', server: ['CONTENT_TYPE' => 'application/json'], content: json_encode([
            'email' => 'ada@example.com',
            'password' => 'correct-horse-1',
            'pseudo' => 'ada',
            'acceptTerms' => true,
            'acceptNewsletter' => $newsletter,
        ], \JSON_THROW_ON_ERROR));
        $this->assertResponseStatusCodeSame(201);
    }

    // Un email de bienvenue part à l'inscription, adressé au compte
    // A welcome email is sent at sign-up, addressed to the account
    public function testWelcomeEmailIsSentAtSignUp(): void
    {
        $this->register(true);

        $this->assertEmailCount(1);
        $email = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $email);
        $this->assertSame('Bienvenue sur Ludmigo / Welcome to Ludmigo', $email->getSubject());
        $this->assertSame('ada@example.com', $email->getTo()[0]->getAddress());
    }

    private function textBody(): string
    {
        $email = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $email);

        return (string) $email->getTextBody();
    }

    // Le texte reprend le choix newsletter accepté, en français et en anglais, sans mot de passe
    // The text restates the accepted newsletter choice, in French and English, without the password
    public function testWelcomeEmailStatesAcceptedNewsletter(): void
    {
        $this->register(true);
        $body = $this->textBody();

        $this->assertStringContainsString('Vous avez choisi de recevoir la newsletter.', $body);
        $this->assertStringContainsString('You chose to receive the newsletter.', $body);
        $this->assertStringNotContainsString('correct-horse-1', $body);
    }

    // Sans newsletter, le texte le dit clairement
    // Without the newsletter, the text says so clearly
    public function testWelcomeEmailStatesRefusedNewsletter(): void
    {
        $this->register(false);
        $body = $this->textBody();

        $this->assertStringContainsString("Vous n'avez pas choisi de recevoir la newsletter", $body);
        $this->assertStringContainsString('You did not choose to receive the newsletter', $body);
    }
}
