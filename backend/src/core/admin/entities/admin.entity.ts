import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';
import { Role } from 'src/enums/role.enum';
import { enumColumnType } from 'src/database/column-types';

@Entity({ name: 'admins' })
export class AdminEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Index('UQ_ADMINS_EMAIL', { unique: true })
  @Column({ type: 'varchar', length: 150 })
  email!: string;

  @Column({ type: 'varchar', select: false })
  password!: string;

  @Column({
    type: enumColumnType,
    enum: Role,
    default: Role.ADMIN
  })
  role!: Role;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
