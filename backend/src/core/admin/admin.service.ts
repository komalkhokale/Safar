import { ConflictException, Injectable } from '@nestjs/common';
import { Role } from 'src/enums/role.enum';
import { AdminEntity } from './entities/admin.entity';
import { AdminRepository } from './repositories/admin.repository';

@Injectable()
export class AdminService {
  constructor(private readonly adminRepository: AdminRepository) {}

  async createAdmin(params: {
    name: string;
    email: string;
    password: string;
    role?: Role;
  }): Promise<AdminEntity> {
    const existingAdmin = await this.adminRepository.findByEmail(params.email);

    if (existingAdmin) {
      throw new ConflictException('An admin with this email already exists');
    }

    return this.adminRepository.createAndSave({
      ...params,
      role: params.role ?? Role.ADMIN
    });
  }

  findByEmail(email: string, includePassword = false) {
    return this.adminRepository.findByEmail(email, includePassword);
  }
}
