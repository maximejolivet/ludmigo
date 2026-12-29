<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\MailerAssertionsTrait;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;
use Symfony\Component\Mime\Email;

// Réinitialisation du mot de passe (nécessite la base ludmigo_test)
// Password reset (needs the ludmigo_test database)
final class PasswordResetTest extends WebTestCase
{
    use MailerAssertionsTrait;

    private const PASSWORD = 'correct-horse-1';
    private const NEW_PASSWORD = 'brand-new-horse-2';

    private KernelBrowser $client;

    protected function setUp(): void
    {
        $this->client = static::createClient();
        $connection = static::getContainer()->get(EntityManagerInterface::class)->getConnection();
        $connection->executeStatement('DELETE FROM password_reset_token');
        $connection->executeStatement('DELETE FROM refresh_token');
        $connection->executeStatement('DELETE FROM consent');
        $connection->executeStatement('DELETE FROM user');

        $this->post('/api/auth/register', ['email' => 'ada@example.com', 'password' => self::PASSWORD, 'pseudo' => 'ada', 'acceptTerms' => true]);
        $this->assertResponseStatusCodeSame(201);
    }

    /** @param array<string, mixed> $data */
    private function post(string $uri, array $data): void
    {
        $this->client->request('POST', $uri, server: ['CONTENT_TYPE' => 'application/json'], content: json_encode($data, \JSON_THROW_ON_ERROR));
    }

    // Le jeton brut n'est que dans l'email ; la base ne garde que son empreinte
    // The raw token is only in the email; the database keeps only its hash
    private function requestResetAndGetToken(string $email = 'ada@example.com'): string
    {
        $this->post('/api/auth/password/request', ['email' => $email]);
        $this->assertResponseStatusCodeSame(202);

        $message = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $message, 'Un email de réinitialisation est attendu');
        preg_match('/token=([a-f0-9]{64})/', (string) $message->getTextBody(), $matches);
        $this->assertArrayHasKey(1, $matches);

        return $matches[1];
    }

    // Un email connu reçoit un lien ; une adresse inconnue a la même réponse, sans email
    // A known email gets a link; an unknown address gets the same answer, with no email
    public function testRequestSendsLinkOnlyForKnownAccount(): void
    {
        $this->requestResetAndGetToken();
        $this->assertEmailCount(1);

        // Le compteur d'emails ne couvre que la dernière requête / The email counter only covers the last request
        $this->post('/api/auth/password/request', ['email' => 'nobody@example.com']);
        $this->assertResponseStatusCodeSame(202);
        $this->assertEmailCount(0);
    }

    // Le nouveau mot de passe remplace l'ancien, et le lien ne sert qu'une fois
    // The new password replaces the old one, and the link works only once
    public function testResetChangesPasswordAndTokenIsSingleUse(): void
    {
        $token = $this->requestResetAndGetToken();

        $this->post('/api/auth/password/reset', ['token' => $token, 'password' => self::NEW_PASSWORD]);
        $this->assertResponseStatusCodeSame(204);

        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::NEW_PASSWORD]);
        $this->assertResponseIsSuccessful();

        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $this->assertResponseStatusCodeSame(401);

        $this->post('/api/auth/password/reset', ['token' => $token, 'password' => 'another-horse-3']);
        $this->assertResponseStatusCodeSame(422);
    }

    // Un lien expiré (plus d'une heure) est refusé
    // An expired link (more than one hour old) is rejected
    public function testExpiredTokenIsRejected(): void
    {
        $token = $this->requestResetAndGetToken();
        static::getContainer()->get(EntityManagerInterface::class)->getConnection()
            ->executeStatement('UPDATE password_reset_token SET expires_at = NOW() - INTERVAL 1 MINUTE');

        $this->post('/api/auth/password/reset', ['token' => $token, 'password' => self::NEW_PASSWORD]);
        $this->assertResponseStatusCodeSame(422);
    }

    // Changer le mot de passe révoque les sessions : le refresh token ne marche plus
    // Changing the password revokes sessions: the refresh token no longer works
    public function testResetRevokesRefreshTokens(): void
    {
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $refresh = json_decode((string) $this->client->getResponse()->getContent(), true)['refresh_token'];

        $token = $this->requestResetAndGetToken();
        $this->post('/api/auth/password/reset', ['token' => $token, 'password' => self::NEW_PASSWORD]);
        $this->assertResponseStatusCodeSame(204);

        $this->post('/api/auth/refresh', ['refresh_token' => $refresh]);
        $this->assertResponseStatusCodeSame(401);
    }

    // Le nouveau mot de passe suit les mêmes règles qu'à l'inscription
    // The new password follows the same rules as sign-up
    public function testResetRejectsWeakPassword(): void
    {
        $token = $this->requestResetAndGetToken();

        $this->post('/api/auth/password/reset', ['token' => $token, 'password' => 'short1']);
        $this->assertResponseStatusCodeSame(422);
    }

    // Un jeton inventé est refusé
    // A made-up token is rejected
    public function testUnknownTokenIsRejected(): void
    {
        $this->post('/api/auth/password/reset', ['token' => str_repeat('a', 64), 'password' => self::NEW_PASSWORD]);
        $this->assertResponseStatusCodeSame(422);
    }
}
