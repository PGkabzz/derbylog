/*
  Warnings:

  - A unique constraint covering the columns `[school_id,name]` on the table `jerseys` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "jerseys_school_id_name_key" ON "jerseys"("school_id", "name");
