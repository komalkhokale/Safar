import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'flights' })
export class FlightEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'flight_number', type: 'varchar', length: 30 })
  flightNumber!: string;

  @Column({ type: 'varchar', length: 120 })
  airline!: string;

  @Column({ type: 'varchar', length: 120 })
  origin!: string;

  @Column({ type: 'varchar', length: 120 })
  destination!: string;

  @Column({ name: 'departure_time', type: 'timestamptz' })
  departureTime!: Date;

  @Column({ name: 'arrival_time', type: 'timestamptz' })
  arrivalTime!: Date;

  @Column({ type: 'double precision' })
  price!: number;

  @Column({ name: 'total_seats', type: 'int' })
  totalSeats!: number;

  @Column({ name: 'available_seats', type: 'int' })
  availableSeats!: number;

  @Column({ name: 'class_type', type: 'varchar', length: 60 })
  classType!: string;
}
