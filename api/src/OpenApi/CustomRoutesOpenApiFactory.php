<?php

declare(strict_types=1);

namespace App\OpenApi;

use ApiPlatform\OpenApi\Factory\OpenApiFactoryInterface;
use ApiPlatform\OpenApi\Model\MediaType;
use ApiPlatform\OpenApi\Model\Operation;
use ApiPlatform\OpenApi\Model\PathItem;
use ApiPlatform\OpenApi\Model\RequestBody;
use ApiPlatform\OpenApi\Model\Response;
use ApiPlatform\OpenApi\OpenApi;
use Symfony\Component\DependencyInjection\Attribute\AsDecorator;
use Symfony\Component\DependencyInjection\Attribute\AutowireDecorated;

// Ajoute à la documentation les routes écrites à la main (contrôleurs Symfony, hors API Platform) :
// authentification, profil, export et suppression du compte. À garder à jour quand une route change.
// Adds the hand-written routes (Symfony controllers, outside API Platform) to the documentation:
// authentication, profile, export and account deletion. Keep it up to date when a route changes.
#[AsDecorator(decorates: 'api_platform.openapi.factory')]
final class CustomRoutesOpenApiFactory implements OpenApiFactoryInterface
{
    private const JWT = [['JWT' => []]];
    private const NO_AUTH = [];

    public function __construct(
        #[AutowireDecorated]
        private readonly OpenApiFactoryInterface $decorated,
    ) {
    }

    /** @param array<string, mixed> $context */
    public function __invoke(array $context = []): OpenApi
    {
        $openApi = ($this->decorated)($context);
        $paths = $openApi->getPaths();

        // Corps JSON et réponses : schémas simples, décrits en tableaux / JSON bodies and responses: simple schemas, as arrays
        $paths->addPath('/api/auth/register', new PathItem(post: $this->op(
            'registerUser',
            'Auth',
            'Créer un compte / Create an account',
            self::NO_AUTH,
            $this->body(['email', 'password', 'pseudo', 'acceptTerms', 'acceptAge'], ['email' => 'string', 'password' => 'string', 'pseudo' => 'string', 'acceptTerms' => 'boolean', 'acceptAge' => 'boolean', 'acceptNewsletter' => 'boolean']),
            ['201' => 'Compte créé, code envoyé par email (à valider via /api/auth/code/verify) / Account created, code sent by email (validate via /api/auth/code/verify)', '422' => 'Violations / Violations']
        )));

        // Connexion, étape 1 : mot de passe valide, un code est envoyé / Sign-in, step 1: valid password, a code is sent
        $paths->addPath('/api/auth/login', new PathItem(post: $this->op(
            'loginUser',
            'Auth',
            'Connexion, étape 1 : envoi d\'un code / Sign-in, step 1: code sent',
            self::NO_AUTH,
            $this->body(['email', 'password'], ['email' => 'string', 'password' => 'string']),
            ['202' => 'Code envoyé par email, aucun jeton émis / Code emailed, no token issued', '401' => 'Identifiants incorrects / Wrong credentials', '503' => 'Envoi du code impossible / Code could not be sent']
        )));

        // Connexion, étape 2 : le code valide ouvre la session / Sign-in, step 2: a valid code opens the session
        $paths->addPath('/api/auth/code/verify', new PathItem(post: $this->op(
            'verifyEmailCode',
            'Auth',
            'Valider le code reçu par email / Validate the code received by email',
            self::NO_AUTH,
            $this->body(['email', 'code'], ['email' => 'string', 'code' => 'string']),
            ['200' => 'JWT et refresh token / JWT and refresh token', '422' => 'Code invalide, expiré ou déjà utilisé / Invalid, expired or already used code']
        )));

        $paths->addPath('/api/auth/refresh', new PathItem(post: $this->op(
            'refreshToken',
            'Auth',
            'Renouveler le JWT / Renew the JWT',
            self::NO_AUTH,
            $this->body(['refresh_token'], ['refresh_token' => 'string']),
            ['200' => 'Nouveau JWT / New JWT', '401' => 'Jeton inconnu, expiré ou révoqué / Unknown, expired or revoked token']
        )));

        $paths->addPath('/api/auth/logout', new PathItem(post: $this->op(
            'logoutUser',
            'Auth',
            'Déconnexion / Sign out',
            self::NO_AUTH,
            $this->body(['refresh_token'], ['refresh_token' => 'string']),
            ['204' => 'Refresh token révoqué / Refresh token revoked']
        )));

        $paths->addPath('/api/auth/password/request', new PathItem(post: $this->op(
            'requestPasswordReset',
            'Auth',
            'Demander un lien de réinitialisation / Request a reset link',
            self::NO_AUTH,
            $this->body(['email'], ['email' => 'string']),
            ['202' => 'Réponse neutre, identique que le compte existe ou non / Neutral answer, same whether or not the account exists']
        )));

        $paths->addPath('/api/auth/password/reset', new PathItem(post: $this->op(
            'resetPassword',
            'Auth',
            'Choisir un nouveau mot de passe / Choose a new password',
            self::NO_AUTH,
            $this->body(['token', 'password'], ['token' => 'string', 'password' => 'string']),
            ['204' => 'Mot de passe changé, sessions révoquées / Password changed, sessions revoked', '422' => 'Lien invalide ou expiré, ou mot de passe refusé / Invalid or expired link, or password refused']
        )));

        $paths->addPath('/api/health', new PathItem(get: $this->op(
            'health',
            'Système',
            'Santé de l\'API / API health',
            self::NO_AUTH,
            null,
            ['200' => 'API disponible / API available']
        )));

        $paths->addPath('/api/me', new PathItem(
            get: $this->op(
                'getMe',
                'Profil',
                'Profil de l\'utilisateur connecté / Signed-in user profile',
                self::JWT,
                null,
                ['200' => 'Profil, sans mot de passe / Profile, without password', '401' => 'Non connecté / Not signed in']
            ),
            patch: $this->op(
                'updateMe',
                'Profil',
                'Modifier le pseudo et la ville / Update pseudo and city',
                self::JWT,
                $this->body([], ['pseudo' => 'string', 'city' => 'string']),
                ['200' => 'Profil modifié / Profile updated', '422' => 'Pseudo déjà pris ou invalide / Pseudo taken or invalid']
            ),
            delete: $this->op(
                'deleteMe',
                'Profil',
                'Supprimer le compte (anonymisation) / Delete the account (anonymisation)',
                self::JWT,
                $this->body(['password'], ['password' => 'string']),
                ['204' => 'Compte anonymisé, sessions révoquées / Account anonymised, sessions revoked', '422' => 'Mot de passe incorrect / Incorrect password']
            )
        ));

        $paths->addPath('/api/me/export', new PathItem(get: $this->op(
            'exportMe',
            'Profil',
            'Export RGPD des données (JSON) / GDPR data export (JSON)',
            self::JWT,
            null,
            ['200' => 'Profil et consentements, en pièce jointe / Profile and consents, as an attachment']
        )));

        $paths->addPath('/api/me/password', new PathItem(post: $this->op(
            'changePassword',
            'Profil',
            'Changer le mot de passe / Change the password',
            self::JWT,
            $this->body(['currentPassword', 'newPassword'], ['currentPassword' => 'string', 'newPassword' => 'string']),
            ['204' => 'Mot de passe changé, sessions révoquées : se reconnecter / Password changed, sessions revoked: sign in again', '422' => 'Ancien mot de passe incorrect ou nouveau refusé / Current password incorrect or new one refused']
        )));

        return $openApi->withPaths($paths);
    }

    /**
     * @param list<array<string, array<mixed>>> $security
     * @param array<int|string, string>         $responses
     */
    private function op(string $id, string $tag, string $summary, array $security, ?RequestBody $body, array $responses): Operation
    {
        $built = [];
        foreach ($responses as $status => $description) {
            $built[$status] = new Response(description: $description);
        }

        return new Operation(
            operationId: $id,
            tags: [$tag],
            responses: $built,
            summary: $summary,
            requestBody: $body,
            security: $security,
        );
    }

    /**
     * @param list<string>          $required
     * @param array<string, string> $properties propriété => type JSON / property => JSON type
     */
    private function body(array $required, array $properties): RequestBody
    {
        $schema = ['type' => 'object', 'properties' => []];
        foreach ($properties as $name => $type) {
            $schema['properties'][$name] = ['type' => $type];
        }
        if ([] !== $required) {
            $schema['required'] = $required;
        }

        return new RequestBody(content: new \ArrayObject(['application/json' => new MediaType(schema: new \ArrayObject($schema))]), required: [] !== $required);
    }
}
