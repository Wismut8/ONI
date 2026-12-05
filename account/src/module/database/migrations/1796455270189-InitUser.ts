import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitUser1796455270189 implements MigrationInterface {
  name = 'InitUser1796455270189';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);
    await queryRunner.query(
      `CREATE TABLE "user" ("user_id" uuid NOT NULL DEFAULT uuid_generate_v4(), "phone" character varying(20) NOT NULL, "login" character varying(20) NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "passwordHash" character varying NOT NULL, "passwordSalt" character varying NOT NULL, "balance" character varying NOT NULL DEFAULT '0', "isDeleted" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_758b8ce7c18b9d347461b30228d" PRIMARY KEY ("user_id"))`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."user_id" IS 'Идентификатор пользователя'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."phone" IS 'Номер телефона пользователя'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."login" IS 'Логин пользователя'`,
    );
    await queryRunner.query(`COMMENT ON COLUMN "user"."firstName" IS 'Имя'`);
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."lastName" IS 'Фамилия'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."passwordHash" IS 'Хеш пароля'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."passwordSalt" IS 'Соль пароля'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."balance" IS 'Баланс'`,
    );
    await queryRunner.query(
      `COMMENT ON COLUMN "user"."isDeleted" IS 'Был ли удален аккаунт'`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_a62473490b3e4578fd683235c5" ON "user" ("login")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_879e6347c8b70d3698eeefee76" ON "user" ("user_id", "phone")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `DROP INDEX "public"."IDX_879e6347c8b70d3698eeefee76"`,
    );
    await queryRunner.query(
      `DROP INDEX "public"."IDX_a62473490b3e4578fd683235c5"`,
    );
    await queryRunner.query(`DROP TABLE "user"`);
  }
}
