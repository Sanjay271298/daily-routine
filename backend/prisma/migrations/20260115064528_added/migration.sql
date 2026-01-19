-- CreateEnum
CREATE TYPE "Weekday" AS ENUM ('SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT');

-- AlterTable
ALTER TABLE "Task" ADD COLUMN     "repeatDays" "Weekday"[] DEFAULT ARRAY[]::"Weekday"[];
