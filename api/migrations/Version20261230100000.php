<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

/**
 * Double vérification par code email : table email_code et date de vérification du compte.
 * Email code double verification: email_code table and account verification date.
 */
final class Version20261230100000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Code de vérification par email / Email verification code';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE email_code (id BINARY(16) NOT NULL, code_hash VARCHAR(64) NOT NULL, expires_at DATETIME NOT NULL, attempts SMALLINT NOT NULL, used_at DATETIME DEFAULT NULL, user_id BINARY(16) NOT NULL, INDEX IDX_E823101DA76ED395 (user_id), PRIMARY KEY (id)) DEFAULT CHARACTER SET utf8mb4');
        $this->addSql('ALTER TABLE email_code ADD CONSTRAINT FK_E823101DA76ED395 FOREIGN KEY (user_id) REFERENCES user (id) ON DELETE CASCADE');
        $this->addSql('ALTER TABLE user ADD email_verified_at DATETIME DEFAULT NULL');
        // Les comptes existants sont considérés comme vérifiés, à leur date de création / Existing accounts count as verified, at their creation date
        $this->addSql('UPDATE user SET email_verified_at = created_at');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE email_code DROP FOREIGN KEY FK_E823101DA76ED395');
        $this->addSql('DROP TABLE email_code');
        $this->addSql('ALTER TABLE user DROP email_verified_at');
    }
}
