import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateUrlShortenerAndSeed1765500000000
  implements MigrationInterface
{
  name = 'CreateUrlShortenerAndSeed1765500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // IF NOT EXISTS: the table may already exist from the earlier
    // `synchronize: true` runs.
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "url_shortener" (
        "id" uuid NOT NULL DEFAULT gen_random_uuid(),
        "url" character varying NOT NULL,
        "short_code" character varying NOT NULL,
        CONSTRAINT "PK_url_shortener_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_url_shortener_url" UNIQUE ("url"),
        CONSTRAINT "UQ_url_shortener_short_code" UNIQUE ("short_code")
      )
    `);

    // ON CONFLICT DO NOTHING: safe to run even if the row is already there.
    await queryRunner.query(`
      INSERT INTO "url_shortener" ("url", "short_code")
      VALUES ('https://example.com', 'abc1234')
      ON CONFLICT DO NOTHING
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "url_shortener"`);
  }
}
