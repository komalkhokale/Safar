import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { timestampColumnType } from 'src/database/column-types';

@Entity({ name: 'buses' })
export class BusEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'bus_number', type: 'varchar', length: 30 })
  busNumber!: string;

  @Column({ type: 'varchar', length: 120 })
  operator!: string;

  @Column({ type: 'varchar', length: 120 })
  origin!: string;

  @Column({ type: 'varchar', length: 120 })
  destination!: string;

  @Column({ name: 'departure_time', type: timestampColumnType })
  departureTime!: Date;

  @Column({ name: 'arrival_time', type: timestampColumnType })
  arrivalTime!: Date;

  @Column({ type: 'double precision' })
  price!: number;

  @Column({ name: 'total_seats', type: 'int' })
  totalSeats!: number;

  @Column({ name: 'available_seats', type: 'int' })
  availableSeats!: number;

  @Column({ name: 'bus_type', type: 'varchar', length: 60 })
  busType!: string;
}
