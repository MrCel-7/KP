/*
  Warnings:

  - You are about to drop the column `createAt` on the `popupview` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `popupview` DROP COLUMN `createAt`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);
