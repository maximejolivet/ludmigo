<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Table des jetons de réinitialisation du mot de passe (E1-S1).
 * Password reset token table (E1-S1).
 */
final class Version20261230083259 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Crée la table password_reset_token / Creates the password_reset_token table';
    }

    public function up(Schema $schema): void
    {
        // Jetons à usage unique, stockés sous forme d'empreinte / Single-use tokens, stored as a hash
        $this->addSql('CREATE TABLE password_reset_token (id BINARY(16) NOT NULL, token_hash VARCHAR(64) NOT NULL, expires_at DATETIME NOT NULL, used_at DATETIME DEFAULT NULL, user_id BINARY(16) NOT NULL, UNIQUE INDEX UNIQ_6B7BA4B6B3BC57DA (token_hash), INDEX IDX_6B7BA4B6A76ED395 (user_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE password_reset_token ADD CONSTRAINT FK_6B7BA4B6A76ED395 FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE');
    }

    public function down(Schema $schema): void
    {
        // Retour arrière : supprime la table / Rollback: drops the table
        $this->addSql('ALTER TABLE password_reset_token DROP FOREIGN KEY FK_6B7BA4B6A76ED395');
        $this->addSql('DROP TABLE password_reset_token');
    }
}
