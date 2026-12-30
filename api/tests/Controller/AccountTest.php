<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

// Profil, export, changement et suppression du compte (E1-S3, E1-S4, changement de mot de passe)
// Profile, export, password change and account deletion (E1-S3, E1-S4, password change)
// Nécessite la base ludmigo_test / Needs the ludmigo_test database
final class AccountTest extends WebTestCase
{
    use EmailCodeSignInTrait;
    use \Symfony\Bundle\FrameworkBundle\Test\MailerAssertionsTrait;

    private const PASSWORD = 'Correct-horse-1';
    private const NEW_PASSWORD = 'Brand-new-horse-2';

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

    /** @param array<string, mixed>|null $data */
    private function call(string $method, string $uri, ?array $data = null, ?string $token = null): void
    {
        $server = ['CONTENT_TYPE' => 'application/json'];
        if (null !== $token) {
            $server['HTTP_AUTHORIZATION'] = 'Bearer '.$token;
        }
        $this->client->request($method, $uri, server: $server, content: null === $data ? null : json_encode($data, \JSON_THROW_ON_ERROR));
    }

    /** @return array{token: string, refresh_token: string} */
    private function registerAndLogin(string $email = 'ada@example.com', string $pseudo = 'ada', string $password = self::PASSWORD): array
    {
        $this->call('POST', '/api/auth/register', ['email' => $email, 'password' => $password, 'pseudo' => $pseudo, 'acceptTerms' => true, 'acceptAge' => true]);
        $this->assertResponseStatusCodeSame(201);

        return $this->signInWithEmailCode($email, $password);
    }

    // Le pseudo et la ville se modifient ; une ville vide l'efface
    // Pseudo and city can be changed; an empty city clears it
    public function testProfileUpdatesPseudoAndCity(): void
    {
        $tokens = $this->registerAndLogin();

        $this->call('PATCH', '/api/me', ['pseudo' => 'ada_lovelace', 'city' => ' Lyon '], $tokens['token']);
        $this->assertResponseIsSuccessful();
        $body = json_decode((string) $this->client->getResponse()->getContent(), true);
        $this->assertSame('ada_lovelace', $body['pseudo']);
        $this->assertSame('Lyon', $body['city']);

        $this->call('PATCH', '/api/me', ['city' => ''], $tokens['token']);
        $this->assertResponseIsSuccessful();
        $this->assertNull(json_decode((string) $this->client->getResponse()->getContent(), true)['city']);
    }

    // Un pseudo déjà pris est refusé, et rien n'est modifié
    // A taken pseudo is rejected, and nothing changes
    public function testProfileRejectsDuplicatePseudo(): void
    {
        $tokens = $this->registerAndLogin();
        $this->registerAndLogin('bob@example.com', 'bob');

        $this->call('PATCH', '/api/me', ['pseudo' => 'bob'], $tokens['token']);
        $this->assertResponseStatusCodeSame(422);

        $this->call('GET', '/api/me', null, $tokens['token']);
        $this->assertSame('ada', json_decode((string) $this->client->getResponse()->getContent(), true)['pseudo']);
    }

    // L'export contient le profil et les consentements, jamais le mot de passe
    // The export contains the profile and consents, never the password
    public function testExportContainsProfileAndConsentsWithoutPassword(): void
    {
        $tokens = $this->registerAndLogin();

        $this->call('GET', '/api/me/export', null, $tokens['token']);
        $this->assertResponseIsSuccessful();
        $this->assertStringContainsString('attachment', (string) $this->client->getResponse()->headers->get('Content-Disposition'));

        $raw = (string) $this->client->getResponse()->getContent();
        $this->assertStringNotContainsString('password', $raw);
        $data = json_decode($raw, true);
        $this->assertSame('ada@example.com', $data['profile']['email']);
        $this->assertCount(3, $data['consents']);
    }

    // Le changement exige l'ancien mot de passe, puis révoque toutes les sessions
    // Changing requires the current password, then revokes all sessions
    public function testPasswordChangeRequiresCurrentAndRevokesSessions(): void
    {
        $tokens = $this->registerAndLogin();

        $this->call('POST', '/api/me/password', ['currentPassword' => 'wrong-password-1', 'newPassword' => self::NEW_PASSWORD], $tokens['token']);
        $this->assertResponseStatusCodeSame(422);

        $this->call('POST', '/api/me/password', ['currentPassword' => self::PASSWORD, 'newPassword' => self::NEW_PASSWORD], $tokens['token']);
        $this->assertResponseStatusCodeSame(204);

        $this->call('POST', '/api/auth/refresh', ['refresh_token' => $tokens['refresh_token']]);
        $this->assertResponseStatusCodeSame(401);

        $this->call('POST', '/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $this->assertResponseStatusCodeSame(401);
        $this->signInWithEmailCode('ada@example.com', self::NEW_PASSWORD);
    }

    // Le nouveau mot de passe suit la règle commune
    // The new password follows the shared rule
    public function testPasswordChangeRejectsWeakNewPassword(): void
    {
        $tokens = $this->registerAndLogin();

        $this->call('POST', '/api/me/password', ['currentPassword' => self::PASSWORD, 'newPassword' => 'short1'], $tokens['token']);
        $this->assertResponseStatusCodeSame(422);
    }

    // La suppression redemande le mot de passe, puis anonymise le compte sans effacer les consentements
    // Deletion asks for the password again, then anonymises the account without erasing consents
    public function testDeleteRequiresPasswordThenAnonymisesAccount(): void
    {
        $tokens = $this->registerAndLogin();

        $this->call('DELETE', '/api/me', ['password' => 'wrong-password-1'], $tokens['token']);
        $this->assertResponseStatusCodeSame(422);

        $this->call('DELETE', '/api/me', ['password' => self::PASSWORD], $tokens['token']);
        $this->assertResponseStatusCodeSame(204);

        $connection = static::getContainer()->get(EntityManagerInterface::class)->getConnection();
        $user = $connection->fetchAssociative('SELECT email, pseudo, city, deleted_at FROM user');
        $this->assertStringStartsWith('deleted-', (string) $user['email']);
        $this->assertStringStartsWith('supprime-', (string) $user['pseudo']);
        $this->assertNull($user['city']);
        $this->assertNotNull($user['deleted_at']);
        $this->assertSame(3, (int) $connection->fetchOne('SELECT COUNT(*) FROM consent'));

        // Plus de connexion, ni de session, ni de refresh token
        // No more sign-in, session or refresh token
        $this->call('POST', '/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $this->assertResponseStatusCodeSame(401);
        $this->call('GET', '/api/me', null, $tokens['token']);
        $this->assertResponseStatusCodeSame(401);
        $this->call('POST', '/api/auth/refresh', ['refresh_token' => $tokens['refresh_token']]);
        $this->assertResponseStatusCodeSame(401);
    }
}
