import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from 'typeorm';
import { HotelEntity } from 'src/core/hotel/entities/hotel.entity';
import { InventoryEntity } from 'src/core/inventory/entities/inventory.entity';
import { jsonArrayColumn, uuidColumnType } from 'src/database/column-types';

@Entity({ name: 'rooms' })
export class RoomEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'hotel_id', type: uuidColumnType })
  hotelId!: string;

  @ManyToOne(() => HotelEntity, (hotel) => hotel.rooms, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'hotel_id' })
  hotel!: HotelEntity;

  @Column({ type: 'varchar', length: 100 })
  type!: string;

  @Column({ name: 'price_per_night', type: 'double precision' })
  pricePerNight!: number;

  @Column({ name: 'max_occupancy', type: 'int' })
  maxOccupancy!: number;

  @Column(jsonArrayColumn())
  amenities!: string[];

  @Column(jsonArrayColumn())
  images!: string[];

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @OneToMany(() => InventoryEntity, (inventory) => inventory.room)
  inventory!: InventoryEntity[];
}
