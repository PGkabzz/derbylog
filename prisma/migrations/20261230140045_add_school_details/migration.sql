/*
  Warnings:

  - Added the required column `main_colour` to the `schools` table without a default value. This is not possible if the table is not empty.
  - Added the required column `province` to the `schools` table without a default value. This is not possible if the table is not empty.
  - Added the required column `second_colour` to the `schools` table without a default value. This is not possible if the table is not empty.
  - Added the required column `town` to the `schools` table without a default value. This is not possible if the table is not empty.
  - Made the column `short_name` on table `schools` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "school_status" AS ENUM ('active', 'hidden');

-- AlterTable
ALTER TABLE "schools" ADD COLUMN     "about" TEXT,
ADD COLUMN     "address" TEXT,
ADD COLUMN     "badge_path" TEXT,
ADD COLUMN     "boarder_count" INTEGER,
ADD COLUMN     "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "founded_year" INTEGER,
ADD COLUMN     "learner_count" INTEGER,
ADD COLUMN     "main_colour" TEXT NOT NULL,
ADD COLUMN     "motto" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "province" TEXT NOT NULL,
ADD COLUMN     "second_colour" TEXT NOT NULL,
ADD COLUMN     "status" "school_status" NOT NULL DEFAULT 'active',
ADD COLUMN     "town" TEXT NOT NULL,
ADD COLUMN     "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "website" TEXT,
ALTER COLUMN "short_name" SET NOT NULL;
