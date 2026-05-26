import { MigrationInterface, QueryRunner } from "typeorm";

export class AddHotelIdentityConstraint1768560000000 implements MigrationInterface {
  name = "AddHotelIdentityConstraint1768560000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "hotels"
      SET "is_active" = false
      WHERE
        "name" = CONCAT('The ', "city", ' Grand')
        OR "name" = CONCAT("city", ' Vista Resort')
        OR "name" = CONCAT('Lemon Tree ', "city", ' Central')
        OR "name" = CONCAT('FabHotel ', "city", ' Comforts')
        OR "name" = CONCAT('Radisson ', "city", ' Square')
    `);

    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "IDX_hotels_normalized_identity"
      ON "hotels" (LOWER(TRIM("name")), LOWER(TRIM("city")), LOWER(TRIM("address")))
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'DROP INDEX IF EXISTS "IDX_hotels_normalized_identity"',
    );
  }
}
