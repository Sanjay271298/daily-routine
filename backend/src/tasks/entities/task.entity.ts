import { ApiProperty } from '@nestjs/swagger';
import { Weekday } from '../dto/weekday.enum';

export class TaskEntity {
  @ApiProperty({ example: '5d1ad9a2-2cbb-4a1f-97d1-45e0db3e0a0d' })
  id!: string;

  @ApiProperty({ example: 'Morning Meditation' })
  title!: string;

  @ApiProperty({ example: '06:00', nullable: true })
  time!: string | null;

  @ApiProperty({ example: 1 })
  order!: number;

  @ApiProperty({ example: true })
  isActive!: boolean;

  @ApiProperty({ enum: Weekday, isArray: true, example: ['MON', 'WED', 'FRI'] })
  repeatDays!: Weekday[];

  @ApiProperty({ example: '2026-01-04T10:00:00.000Z' })
  createdAt!: Date;

  @ApiProperty({ example: '2026-01-04T10:00:00.000Z' })
  updatedAt!: Date;
}
