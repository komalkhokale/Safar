import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn
} from 'typeorm';
import { PaymentEntity } from 'src/core/payment/entities/payment.entity';
import { UserEntity } from 'src/core/user/entities/user.entity';
import { enumColumnType, jsonColumnType, uuidColumnType } from 'src/database/column-types';
import { BookingStatus } from 'src/enums/booking-status.enum';
import { BookingType } from 'src/enums/booking-type.enum';

@Entity({ name: 'bookings' })
export class BookingEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: uuidColumnType })
  userId!: string;

  @ManyToOne(() => UserEntity, (user) => user.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;

  @Column({ name: 'booking_type', type: enumColumnType, enum: BookingType })
  bookingType!: BookingType;

  @Column({ name: 'reference_id', type: uuidColumnType })
  referenceId!: string;

  @Column({
    type: enumColumnType,
    enum: BookingStatus,
    default: BookingStatus.PENDING
  })
  status!: BookingStatus;

  @Column({ name: 'total_amount', type: 'double precision' })
  totalAmount!: number;

  @Column({ name: 'traveller_details', type: jsonColumnType, nullable: true })
  travellerDetails!: Record<string, unknown>[] | null;

  @Column({ name: 'contact_details', type: jsonColumnType, nullable: true })
  contactDetails!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'booked_at' })
  bookedAt!: Date;

  @OneToMany(() => PaymentEntity, (payment) => payment.booking)
  payments!: PaymentEntity[];
}
