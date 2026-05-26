import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn
} from 'typeorm';
import { UserEntity } from 'src/core/user/entities/user.entity';
import { enumColumnType, uuidColumnType } from 'src/database/column-types';
import { ReviewReferenceType } from 'src/enums/review-reference-type.enum';

@Entity({ name: 'reviews' })
export class ReviewEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_id', type: uuidColumnType })
  userId!: string;

  @ManyToOne(() => UserEntity, (user) => user.reviews, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: UserEntity;

  @Column({ name: 'reference_type', type: enumColumnType, enum: ReviewReferenceType })
  referenceType!: ReviewReferenceType;

  @Column({ name: 'reference_id', type: uuidColumnType })
  referenceId!: string;

  @Column({ type: 'int' })
  rating!: number;

  @Column({ type: 'text' })
  comment!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;
}
