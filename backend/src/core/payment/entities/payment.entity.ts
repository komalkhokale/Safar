import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from 'typeorm';
import { BookingEntity } from 'src/core/booking/entities/booking.entity';
import { UserEntity } from 'src/core/user/entities/user.entity';
import { enumColumnType, timestampColumnType, uuidColumnType } from 'src/database/column-types';
import { PaymentStatus } from 'src/enums/payment-status.enum';

@Entity({ name: 'payments' })
export class PaymentEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'booking_id', type: uuidColumnType })
  bookingId!: string;

  @ManyToOne(() => BookingEntity, (booking) => booking.payments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'booking_id' })
  booking!: BookingEntity;

  @Column({ name: 'user_id', type: uuidColumnType })
  userId!: string;

  @ManyToOne(() => UserEntity, (user) => user.payments, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;

  @Column({ type: 'double precision' })
  amount!: number;

  @Column({ type: 'varchar', length: 50 })
  method!: string;

  @Column({
    type: enumColumnType,
    enum: PaymentStatus,
    default: PaymentStatus.PENDING
  })
  status!: PaymentStatus;

  @Column({ name: 'transaction_id', type: 'varchar', length: 120, nullable: true })
  transactionId!: string | null;

  @Column({ name: 'paid_at', type: timestampColumnType, nullable: true })
  paidAt!: Date | null;
}
