import { MigrationInterface, QueryRunner } from 'typeorm'

export class CreateCompanyMedia1710000000000 implements MigrationInterface {
  name = 'CreateCompanyMedia1710000000000'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "ferry_company"."company_media" (
        "id" SERIAL NOT NULL,
        "company_id" integer NOT NULL,
        "site" varchar(100) NOT NULL,
        "type" varchar(20) NOT NULL,
        "file_path" text NOT NULL,
        "alt" jsonb NOT NULL DEFAULT '{}'::jsonb,
        "created_at" timestamptz NOT NULL DEFAULT now(),
        CONSTRAINT "PK_company_media_id" PRIMARY KEY ("id"),
        CONSTRAINT "CHK_company_media_type" CHECK ("type" IN ('main', 'logo', 'gallery')),
        CONSTRAINT "FK_company_media_company_id" FOREIGN KEY ("company_id")
          REFERENCES "ferry_company"."companies"("id")
          ON DELETE CASCADE
      )
    `)

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "idx_company_media_company_site_type"
      ON "ferry_company"."company_media" ("company_id", "site", "type")
    `)

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "uq_company_media_main_logo"
      ON "ferry_company"."company_media" ("company_id", "site", "type")
      WHERE "type" IN ('main', 'logo')
    `)
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "ferry_company"."uq_company_media_main_logo"`)
    await queryRunner.query(`DROP INDEX IF EXISTS "ferry_company"."idx_company_media_company_site_type"`)
    await queryRunner.query(`DROP TABLE IF EXISTS "ferry_company"."company_media"`)
  }
}
