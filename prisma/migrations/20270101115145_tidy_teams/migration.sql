/*
  Warnings:

  - Changed the type of `age_group` on the `teams` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "age_group" AS ENUM ('u7', 'u8', 'u9', 'u10', 'u11', 'u12', 'u13', 'u14', 'u15', 'u16', 'u17', 'u18', 'u19', 'u20', 'u21', 'u23', 'open');

-- AlterTable
ALTER TABLE "teams" DROP COLUMN "age_group",
ADD COLUMN     "age_group" "age_group" NOT NULL,
ALTER COLUMN "level" DROP DEFAULT;

-- DropEnum
DROP TYPE "age_groups";

-- CreateIndex
CREATE UNIQUE INDEX "teams_school_id_sport_id_age_group_level_key" ON "teams"("school_id", "sport_id", "age_group", "level");
