import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { BookingEntity } from 'src/core/booking/entities/booking.entity';
import { PaymentEntity } from 'src/core/payment/entities/payment.entity';
import { ReviewEntity } from 'src/core/review/entities/review.entity';
import { enumColumnType, timestampColumnType } from 'src/database/column-types';
import { Role } from 'src/enums/role.enum';

@Entity({ name: 'users' })
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  name!: string | null;

  @Column({ name: 'first_name', type: 'varchar', length: 80, nullable: true })
  firstName!: string | null;

  @Column({ name: 'last_name', type: 'varchar', length: 80, nullable: true })
  lastName!: string | null;

  @Index('UQ_USERS_PHONE', { unique: true })
  @Column({ type: 'varchar', length: 20 })
  phone!: string;

  @Index('UQ_USERS_EMAIL', { unique: true })
  @Column({ type: 'varchar', length: 150, nullable: true })
  email!: string | null;

  @Column({ type: 'varchar', nullable: true, select: false })
  password!: string | null;

  @Column({
    type: enumColumnType,
    enum: Role,
    default: Role.USER
  })
  role!: Role;

  @Column({ type: 'varchar', length: 6, nullable: true })
  otp!: string | null;

  @Column({ name: 'otp_expires_at', type: timestampColumnType, nullable: true })
  otpExpiresAt!: Date | null;

  @Column({ name: 'is_verified', type: 'boolean', default: false })
  isVerified!: boolean;

  @Column({ type: 'date', nullable: true })
  dob!: string | null;

  @Column({ type: 'text', nullable: true })
  address!: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => BookingEntity, (booking) => booking.user)
  bookings!: BookingEntity[];

  @OneToMany(() => PaymentEntity, (payment) => payment.user)
  payments!: PaymentEntity[];

  @OneToMany(() => ReviewEntity, (review) => review.user)
  reviews!: ReviewEntity[];
}
