# Politique de sécurité

**En bref** : vulnérabilité ? Ne l'ouvrez pas en public. Écrivez par email à l'adresse ci-dessous. Accusé de réception sous 72 h.

## Versions prises en charge

Seules la dernière version de `develop` et la dernière version de production reçoivent les correctifs. Les anciennes versions ne sont plus maintenues.

| Version | Prise en charge |
| --- | --- |
| Dernière version de production | Oui |
| `develop` (dernière version) | Oui |
| Anciennes versions | Non |

## Signaler une vulnérabilité

**Ne créez pas de ticket public, de Pull Request ni de discussion pour un problème de sécurité.**

1. Écrivez par email, en privé : [maximejolivet.pro@gmail.com](mailto:maximejolivet.pro@gmail.com).
2. Incluez les éléments ci-dessous.

Contenu du message :

- la description du problème et son impact potentiel ;
- les étapes pour le reproduire (URL, requête, écran ou chemin dans le code) ;
- la version ou le commit concerné, si vous le connaissez ;
- une preuve de concept, limitée au minimum nécessaire.

## Délais

- **Accusé de réception** : sous 72 h.
- **Qualification** (gravité, périmètre, étapes suivantes) : sous 7 jours.
- **Correctif et publication** : les problèmes confirmés passent en priorité. La date de publication se convient avec vous. Nous citons les personnes qui le souhaitent.

## Périmètre

**Dans le périmètre** :

- l'API (`api/`), y compris authentification, autorisations et données personnelles ;
- l'application web (`web/`), le back office (`admin/`) et l'application mobile (`mobile/`) ;
- la configuration de déploiement du dépôt (`docker/`, `k8s/`, `docker-compose.yml`).

**Hors périmètre** :

- tests de déni de service et de charge contre la production ;
- ingénierie sociale auprès du personnel ou des utilisateurs ;
- problèmes qui exigent un accès physique à un appareil déverrouillé ;
- rapports fondés seulement sur la sortie d'un scanner automatique, sans impact démontré.

## Règles pour les chercheurs

- Testez seulement avec vos propres comptes et données. N'accédez pas, ne modifiez pas, ne supprimez pas les données d'autres utilisateurs.
- Arrêtez dès que le problème est démontré. Ne gardez aucune copie de données personnelles.
- Ne divulguez pas le problème publiquement avant un correctif confirmé ou une date convenue.

## Secrets

Identifiants, clés d'API et mots de passe ne doivent jamais être committés. Vous en trouvez dans le dépôt ou son historique ? Signalez-le tout de suite par email, comme ci-dessus. Considérez-le comme compromis, et ne l'utilisez pas.

<br>

<p align="center">
  <img height="32" src="https://img.shields.io/badge/-%F0%9F%87%AC%F0%9F%87%A7%20English-012169?style=for-the-badge" alt="🇬🇧 English">
</p>

<br>

# Security Policy

**In short**: found a vulnerability? Do not open it publicly. Email the address below. Acknowledgement within 72 hours.

## Supported versions

Only the latest `develop` and the latest production release get security fixes. Older versions are not maintained.

| Version | Supported |
| --- | --- |
| Latest production release | Yes |
| `develop` (latest) | Yes |
| Older releases | No |

## Reporting a vulnerability

**Do not open a public issue, pull request or discussion for a security problem.**

1. Email privately: [maximejolivet.pro@gmail.com](mailto:maximejolivet.pro@gmail.com).
2. Include the items below.

What to include:

- a description of the problem and its potential impact;
- steps to reproduce it (URL, request, screen, or code path);
- the affected version or commit, if known;
- any proof of concept, kept to the minimum needed.

## What to expect

- **Acknowledgement**: within 72 hours.
- **Triage** (severity, scope, next steps): within 7 days.
- **Fix and disclosure**: confirmed issues come first. We agree the publication date with you. We credit reporters who wish to be named.

## Scope

In scope:

- the API (`api/`), including authentication, authorisation and personal data handling;
- the web application (`web/`), the back office (`admin/`) and the mobile application (`mobile/`);
- the deployment configuration in this repository (`docker/`, `k8s/`, `docker-compose.yml`).

Out of scope:

- denial-of-service and load tests against production;
- social engineering of staff or users;
- findings that need physical access to an unlocked device;
- reports based only on automated scanner output, with no demonstrated impact.

## Rules for researchers

- Test only with your own accounts and data. Do not access, modify or delete other users' data.
- Stop as soon as the issue is demonstrated. Keep no copy of personal data.
- Do not disclose the issue publicly before a confirmed fix or an agreed date.

## Secrets

Credentials, API keys and passwords must never be committed. Found one in the repository or its history? Report it right away by email, as above. Treat it as compromised, and do not use it.
