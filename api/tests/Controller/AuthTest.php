<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\KernelBrowser;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

// Parcours d'inscription et de connexion (nécessite la base ludmigo_test)
// Sign-up and sign-in flow (needs the ludmigo_test database)
final class AuthTest extends WebTestCase
{
    use EmailCodeSignInTrait;
    use \Symfony\Bundle\FrameworkBundle\Test\MailerAssertionsTrait;

    private const PASSWORD = 'Correct-horse-1';

    private KernelBrowser $client;

    protected function setUp(): void
    {
        $this->client = static::createClient();
        static::getContainer()->get(EntityManagerInterface::class)
            ->getConnection()->executeStatement('DELETE FROM refresh_token');
        static::getContainer()->get(EntityManagerInterface::class)
            ->getConnection()->executeStatement('DELETE FROM consent');
        static::getContainer()->get(EntityManagerInterface::class)
            ->getConnection()->executeStatement('DELETE FROM user');
    }

    /** @param array<string, mixed> $data */
    private function post(string $uri, array $data, ?string $token = null): void
    {
        $headers = ['CONTENT_TYPE' => 'application/json'];
        if (null !== $token) {
            $headers['HTTP_AUTHORIZATION'] = 'Bearer '.$token;
        }
        $this->client->request('POST', $uri, server: $headers, content: json_encode($data, \JSON_THROW_ON_ERROR));
    }

    private function register(string $email = 'ada@example.com', string $pseudo = 'ada'): void
    {
        $this->post('/api/auth/register', ['email' => $email, 'password' => self::PASSWORD, 'pseudo' => $pseudo, 'acceptTerms' => true, 'acceptAge' => true]);
    }

    // Sans acceptation des CGU, pas de compte / Without accepting the terms, no account
    public function testRegisterRequiresTermsAcceptance(): void
    {
        $this->post('/api/auth/register', ['email' => 'a@example.com', 'password' => self::PASSWORD, 'pseudo' => 'ada']);
        $this->assertResponseStatusCodeSame(422);
    }

    // Preuve RGPD et choix newsletter enregistrés, avec la version du texte / GDPR proof and newsletter choice recorded, with the text version
    public function testRegisterRecordsConsents(): void
    {
        $this->post('/api/auth/register', ['email' => 'ada@example.com', 'password' => self::PASSWORD, 'pseudo' => 'ada', 'acceptTerms' => true, 'acceptAge' => true]);
        $this->assertResponseStatusCodeSame(201);

        $rows = static::getContainer()->get(EntityManagerInterface::class)->getConnection()
            ->fetchAllAssociative('SELECT type, accepted, terms_version FROM consent ORDER BY type');
        $this->assertSame([
            ['type' => 'age', 'accepted' => 1, 'terms_version' => '2026-12-26'],
            ['type' => 'newsletter', 'accepted' => 0, 'terms_version' => '2026-12-26'],
            ['type' => 'rgpd', 'accepted' => 1, 'terms_version' => '2026-12-26'],
        ], $rows);
    }

    // Une inscription valide crée le compte et ne renvoie jamais le mot de passe
    // A valid sign-up creates the account and never returns the password
    public function testRegisterCreatesAccount(): void
    {
        $this->register('Ada@Example.com');

        $this->assertResponseStatusCodeSame(201);
        $body = json_decode((string) $this->client->getResponse()->getContent(), true);
        $this->assertSame('ada@example.com', $body['email']);
        $this->assertArrayNotHasKey('password', $body);
    }

    // Sans case d'âge cochée (15 ans ou accord parental), pas de compte
    // Without the age box ticked (15 or older, or parental consent), no account
    public function testRegisterRequiresAgeConfirmation(): void
    {
        $this->post('/api/auth/register', ['email' => 'a@example.com', 'password' => self::PASSWORD, 'pseudo' => 'ada', 'acceptTerms' => true, 'acceptAge' => false]);
        $this->assertResponseStatusCodeSame(422);
    }

    // Le mot de passe doit avoir une majuscule, une minuscule et un caractère spécial
    // The password must have an uppercase letter, a lowercase letter and a special character
    public function testRegisterRejectsPasswordWithoutSpecialCharacter(): void
    {
        $this->post('/api/auth/register', ['email' => 'a@example.com', 'password' => 'Correct1horse', 'pseudo' => 'ada', 'acceptTerms' => true, 'acceptAge' => true]);
        $this->assertResponseStatusCodeSame(422);
    }

    // Le mot de passe est refusé s'il est trop court ou sans chiffre
    // The password is rejected when too short or without a digit
    public function testRegisterRejectsWeakPassword(): void
    {
        $this->post('/api/auth/register', ['email' => 'a@example.com', 'password' => 'short1', 'pseudo' => 'ada', 'acceptTerms' => true, 'acceptAge' => true]);
        $this->assertResponseStatusCodeSame(422);

        $this->post('/api/auth/register', ['email' => 'a@example.com', 'password' => 'only-letters-here', 'pseudo' => 'ada', 'acceptTerms' => true, 'acceptAge' => true]);
        $this->assertResponseStatusCodeSame(422);
    }

    // L'email et le pseudo sont uniques
    // Email and pseudo are unique
    public function testRegisterRejectsDuplicates(): void
    {
        $this->register();
        $this->register('ada@example.com', 'other');
        $this->assertResponseStatusCodeSame(422);

        $this->register('other@example.com', 'ada');
        $this->assertResponseStatusCodeSame(422);
    }

    // La connexion renvoie un JWT qui ouvre une route protégée
    // Sign-in returns a JWT that opens a protected route
    public function testLoginReturnsUsableToken(): void
    {
        $this->register();
        $token = $this->signInWithEmailCode('ada@example.com', self::PASSWORD)['token'];
        $this->assertNotEmpty($token);

        $this->client->request('GET', '/api/me', server: ['HTTP_AUTHORIZATION' => 'Bearer '.$token]);
        $this->assertResponseIsSuccessful();
        $me = json_decode((string) $this->client->getResponse()->getContent(), true);
        $this->assertSame('ada@example.com', $me['email']);
        $this->assertArrayNotHasKey('password', $me);
    }

    // Mauvais mot de passe : 401, et une route protégée sans jeton : 401
    // Wrong password: 401, and a protected route without a token: 401
    public function testBadCredentialsAndMissingTokenAreRejected(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => 'wrong-password-1']);
        $this->assertResponseStatusCodeSame(401);

        $this->client->request('GET', '/api/me');
        $this->assertResponseStatusCodeSame(401);
    }

    // Un compte supprimé (suppression logique) ne peut plus se connecter
    // A deleted account (soft deletion) can no longer sign in
    public function testDeletedAccountCannotLogin(): void
    {
        $this->register();
        static::getContainer()->get(EntityManagerInterface::class)
            ->getConnection()->executeStatement('UPDATE user SET deleted_at = NOW()');

        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $this->assertResponseStatusCodeSame(401);
    }

    /** @return array{token: string, refresh_token: string} */
    private function login(): array
    {
        $this->register();

        return $this->signInWithEmailCode('ada@example.com', self::PASSWORD);
    }

    // La connexion renvoie aussi un refresh token, qui donne un nouveau JWT valide
    // Sign-in also returns a refresh token, which yields a new valid JWT
    public function testRefreshReturnsNewToken(): void
    {
        $tokens = $this->login();
        $this->assertNotEmpty($tokens['refresh_token']);

        $this->post('/api/auth/refresh', ['refresh_token' => $tokens['refresh_token']]);
        $this->assertResponseIsSuccessful();
        $new = json_decode((string) $this->client->getResponse()->getContent(), true);

        $this->client->request('GET', '/api/me', server: ['HTTP_AUTHORIZATION' => 'Bearer '.$new['token']]);
        $this->assertResponseIsSuccessful();
    }

    // Un refresh token inconnu est refusé
    // An unknown refresh token is rejected
    public function testRefreshRejectsUnknownToken(): void
    {
        $this->post('/api/auth/refresh', ['refresh_token' => 'does-not-exist']);
        $this->assertResponseStatusCodeSame(401);
    }

    // La déconnexion révoque le refresh token : il ne peut plus servir
    // Sign-out revokes the refresh token: it can no longer be used
    public function testLogoutRevokesRefreshToken(): void
    {
        $tokens = $this->login();

        $this->post('/api/auth/logout', ['refresh_token' => $tokens['refresh_token']]);
        $this->assertResponseStatusCodeSame(204);

        $this->post('/api/auth/refresh', ['refresh_token' => $tokens['refresh_token']]);
        $this->assertResponseStatusCodeSame(401);
    }

    // Étape 1 : le mot de passe valide n'ouvre rien, il envoie un code (202, sans jeton)
    // Step 1: a valid password opens nothing, it sends a code (202, no token)
    public function testLoginSendsCodeWithoutTokens(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);

        $this->assertResponseStatusCodeSame(202);
        $body = json_decode((string) $this->client->getResponse()->getContent(), true);
        $this->assertSame('code_sent', $body['status']);
        $this->assertArrayNotHasKey('token', $body);
        $this->assertEmailCount(1);
    }

    // Cinq mauvais codes bloquent le code : même le bon est refusé ensuite
    // Five wrong codes lock the code: even the right one is refused afterwards
    public function testFiveWrongCodesLockTheCode(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $real = $this->codeFromTestEmail();
        $wrong = '000000' === $real ? '000001' : '000000';

        for ($i = 0; $i < 5; ++$i) {
            $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $wrong]);
            $this->assertResponseStatusCodeSame(422);
        }
        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $real]);
        $this->assertResponseStatusCodeSame(422);
    }

    // Un code ne sert qu'une fois
    // A code can be used only once
    public function testCodeIsSingleUse(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $code = $this->codeFromTestEmail();

        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $code]);
        $this->assertResponseIsSuccessful();
        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $code]);
        $this->assertResponseStatusCodeSame(422);
    }

    // Une nouvelle connexion invalide le code précédent
    // A new sign-in invalidates the previous code
    public function testNewCodeInvalidatesPreviousOne(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $first = $this->codeFromTestEmail();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $second = $this->codeFromTestEmail();

        if ($first !== $second) {
            $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $first]);
            $this->assertResponseStatusCodeSame(422);
        }
        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $second]);
        $this->assertResponseIsSuccessful();
    }

    // Un code expiré (plus de 10 minutes) est refusé
    // An expired code (over 10 minutes) is refused
    public function testExpiredCodeIsRejected(): void
    {
        $this->register();
        $this->post('/api/auth/login', ['email' => 'ada@example.com', 'password' => self::PASSWORD]);
        $code = $this->codeFromTestEmail();
        static::getContainer()->get(EntityManagerInterface::class)->getConnection()
            ->executeStatement('UPDATE email_code SET expires_at = NOW() - INTERVAL 1 MINUTE');

        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $code]);
        $this->assertResponseStatusCodeSame(422);
    }

    // L'inscription ne donne pas de session : le code valide ouvre le compte et marque l'email vérifié
    // Sign-up gives no session: the valid code opens the account and marks the email verified
    public function testSignUpIsOpenedByTheCode(): void
    {
        $this->register();
        $this->assertResponseStatusCodeSame(201);
        $body = json_decode((string) $this->client->getResponse()->getContent(), true);
        $this->assertSame('email_code', $body['verification']);
        $this->assertArrayNotHasKey('token', $body);

        $this->post('/api/auth/code/verify', ['email' => 'ada@example.com', 'code' => $this->codeFromTestEmail()]);
        $this->assertResponseIsSuccessful();
        $this->assertNotEmpty(json_decode((string) $this->client->getResponse()->getContent(), true)['token']);

        $verified = static::getContainer()->get(EntityManagerInterface::class)->getConnection()
            ->fetchOne('SELECT email_verified_at FROM user WHERE email = ?', ['ada@example.com']);
        $this->assertNotNull($verified);
    }
}
