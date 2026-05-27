import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { jsonArrayColumn } from 'src/database/column-types';

@Entity({ name: 'holiday_packages' })
export class HolidayPackageEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 180 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'varchar', length: 120 })
  destination!: string;

  @Column({ name: 'duration_days', type: 'int' })
  durationDays!: number;

  @Column({ type: 'double precision' })
  price!: number;

  @Column(jsonArrayColumn())
  includes!: string[];

  @Column(jsonArrayColumn())
  images!: string[];

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
