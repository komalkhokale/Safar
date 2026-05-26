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
import { BookingStatus } from 'src/enums/booking-status.enum';
import { BookingType } from 'src/enums/booking-type.enum';

@Entity({ name: 'bookings' })
export class BookingEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId!: string;

  @ManyToOne(() => UserEntity, (user) => user.bookings, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;

  @Column({ name: 'booking_type', type: 'enum', enum: BookingType })
  bookingType!: BookingType;

  @Column({ name: 'reference_id', type: 'uuid' })
  referenceId!: string;

  @Column({
    type: 'enum',
    enum: BookingStatus,
    default: BookingStatus.PENDING
  })
  status!: BookingStatus;

  @Column({ name: 'total_amount', type: 'double precision' })
  totalAmount!: number;

  @Column({ name: 'traveller_details', type: 'jsonb', nullable: true })
  travellerDetails!: Record<string, unknown>[] | null;

  @Column({ name: 'contact_details', type: 'jsonb', nullable: true })
  contactDetails!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'booked_at' })
  bookedAt!: Date;

  @OneToMany(() => PaymentEntity, (payment) => payment.booking)
  payments!: PaymentEntity[];
}
