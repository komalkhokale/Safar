import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'offers' })
export class OfferEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  code!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ name: 'discount_percent', type: 'double precision' })
  discountPercent!: number;

  @Column({ name: 'max_discount', type: 'double precision' })
  maxDiscount!: number;

  @Column({ name: 'min_booking_amount', type: 'double precision' })
  minBookingAmount!: number;

  @Column({ name: 'valid_from', type: 'timestamptz' })
  validFrom!: Date;

  @Column({ name: 'valid_to', type: 'timestamptz' })
  validTo!: Date;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;
}
