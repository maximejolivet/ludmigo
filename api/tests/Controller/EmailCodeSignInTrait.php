<?php

declare(strict_types=1);

namespace App\Tests\Controller;

use Symfony\Component\Mime\Email;

// Connexion en deux étapes pour les tests : mot de passe, puis code lu dans l'email de test
// Two-step sign-in for tests: password, then the code read from the test email
// La classe doit aussi utiliser MailerAssertionsTrait / The class must also use MailerAssertionsTrait
trait EmailCodeSignInTrait
{
    /** @return array{token: string, refresh_token: string} */
    private function signInWithEmailCode(string $email, string $password): array
    {
        $json = ['CONTENT_TYPE' => 'application/json'];
        $this->client->request('POST', '/api/auth/login', server: $json, content: json_encode(['email' => $email, 'password' => $password], \JSON_THROW_ON_ERROR));
        $this->assertResponseStatusCodeSame(202);

        $this->client->request('POST', '/api/auth/code/verify', server: $json, content: json_encode(['email' => $email, 'code' => $this->codeFromTestEmail()], \JSON_THROW_ON_ERROR));
        $this->assertResponseIsSuccessful();

        return json_decode((string) $this->client->getResponse()->getContent(), true);
    }

    private function codeFromTestEmail(): string
    {
        $message = $this->getMailerMessage();
        $this->assertInstanceOf(Email::class, $message);
        $this->assertMatchesRegularExpression('/code de vérification : (\d{6})/u', (string) $message->getTextBody());
        preg_match('/code de vérification : (\d{6})/u', (string) $message->getTextBody(), $matches);

        return $matches[1];
    }
}
