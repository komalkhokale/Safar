import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from 'typeorm';
import { RoomEntity } from 'src/core/room/entities/room.entity';
import { uuidColumnType } from 'src/database/column-types';

@Entity({ name: 'inventory' })
@Index('UQ_INVENTORY_ROOM_DATE', ['roomId', 'date'], { unique: true })
export class InventoryEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'room_id', type: uuidColumnType })
  roomId!: string;

  @ManyToOne(() => RoomEntity, (room) => room.inventory, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'room_id' })
  room!: RoomEntity;

  @Column({ type: 'date' })
  date!: string;

  @Column({ name: 'available_count', type: 'int', default: 0 })
  availableCount!: number;

  @Column({ name: 'booked_count', type: 'int', default: 0 })
  bookedCount!: number;
}
