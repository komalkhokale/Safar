import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
} from "typeorm";
import { RoomEntity } from "src/core/room/entities/room.entity";
import { jsonArrayColumn } from "src/database/column-types";

@Index("UQ_hotels_name_city_address", ["name", "city", "address"], {
  unique: true,
})
@Entity({ name: "hotels" })
export class HotelEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 160 })
  name!: string;

  @Column({ type: "text" })
  description!: string;

  @Column({ type: "text" })
  address!: string;

  @Column({ type: "varchar", length: 120 })
  city!: string;

  @Column({ type: "varchar", length: 120 })
  state!: string;

  @Column({ type: "varchar", length: 120 })
  country!: string;

  @Column({ name: "star_rating", type: "int", default: 0 })
  starRating!: number;

  @Column(jsonArrayColumn())
  amenities!: string[];

  @Column(jsonArrayColumn())
  images!: string[];

  @Column({ name: "is_active", type: "boolean", default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @OneToMany(() => RoomEntity, (room) => room.hotel)
  rooms!: RoomEntity[];
}
