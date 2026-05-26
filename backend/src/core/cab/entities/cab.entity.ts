import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'cabs' })
export class CabEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'cab_type', type: 'varchar', length: 60 })
  cabType!: string;

  @Column({ name: 'base_fare', type: 'double precision' })
  baseFare!: number;

  @Column({ name: 'per_km_rate', type: 'double precision' })
  perKmRate!: number;

  @Column({ name: 'origin_city', type: 'varchar', length: 120 })
  originCity!: string;

  @Column({ name: 'destination_city', type: 'varchar', length: 120 })
  destinationCity!: string;

  @Column({ name: 'is_available', type: 'boolean', default: true })
  isAvailable!: boolean;
}
