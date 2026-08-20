/*
  Warnings:

  - You are about to drop the column `desc` on the `Job` table. All the data in the column will be lost.
  - Added the required column `company` to the `Job` table without a default value. This is not possible if the table is not empty.
  - Added the required column `position` to the `Job` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Job" DROP COLUMN "desc",
ADD COLUMN     "company" TEXT NOT NULL,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "position" TEXT NOT NULL,
ADD COLUMN     "salary" INTEGER,
ADD COLUMN     "tag" TEXT,
ADD COLUMN     "url" TEXT;
