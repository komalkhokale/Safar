import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Role } from 'src/enums/role.enum';
import { UserEntity } from './entities/user.entity';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UserRepository } from './repositories/user.repository';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async createUser(params: {
    phone: string;
    name?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string | null;
    otp?: string;
    otpExpiresAt?: Date;
    dob?: string | null;
    address?: string | null;
    role?: Role;
  }): Promise<UserEntity> {
    const existingUser = await this.userRepository.findByPhone(params.phone);

    if (existingUser) {
      throw new ConflictException('An account with this phone number already exists');
    }

    if (params.email) {
      const existingEmailUser = await this.userRepository.findByEmail(params.email);

      if (existingEmailUser) {
        throw new ConflictException('An account with this email already exists');
      }
    }

    return this.userRepository.createAndSave({
      ...params,
      role: params.role ?? Role.USER
    });
  }

  async findByIdOrFail(id: string): Promise<UserEntity> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  findByPhone(phone: string): Promise<UserEntity | null> {
    return this.userRepository.findByPhone(phone);
  }

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findByEmail(email);
  }

  findByEmailOrPhoneWithPassword(identifier: string): Promise<UserEntity | null> {
    return this.userRepository.findByEmailOrPhoneWithPassword(identifier);
  }

  async getProfile(id: string) {
    const user = await this.findByIdOrFail(id);

    return this.toProfileResponse(user);
  }

  async updateProfile(id: string, payload: UpdateProfileDto) {
    const user = await this.findByIdOrFail(id);

    if (payload.firstName !== undefined) {
      user.firstName = payload.firstName;
    }

    if (payload.lastName !== undefined) {
      user.lastName = payload.lastName;
    }

    if (payload.email !== undefined) {
      if (payload.email) {
        const existingUser = await this.findByEmail(payload.email);

        if (existingUser && existingUser.id !== user.id) {
          throw new ConflictException('An account with this email already exists');
        }
      }

      user.email = payload.email;
    }

    if (payload.phone !== undefined) {
      const trimmedPhone = payload.phone?.trim();

      if (trimmedPhone) {
        const existingUser = await this.findByPhone(trimmedPhone);

        if (existingUser && existingUser.id !== user.id) {
          throw new ConflictException('An account with this phone number already exists');
        }

        user.phone = trimmedPhone;
      }
    }

    if (payload.dob !== undefined) {
      user.dob = payload.dob;
    }

    if (payload.address !== undefined) {
      user.address = payload.address;
    }

    user.name =
      [user.firstName, user.lastName].filter(Boolean).join(' ').trim() || user.name || null;

    const updatedUser = await this.userRepository.save(user);

    return this.toProfileResponse(updatedUser);
  }

  async findAll() {
    const users = await this.userRepository.findAll();
    return users.map((user) => this.toProfileResponse(user));
  }

  async deleteAccount(id: string) {
    const user = await this.findByIdOrFail(id);
    await this.userRepository.delete(user);
    return { message: 'Account deleted successfully' };
  }

  toProfileResponse(user: UserEntity) {
    const combinedName = [user.firstName, user.lastName].filter(Boolean).join(' ').trim();

    return {
      id: user.id,
      name: user.name ?? (combinedName.length > 0 ? combinedName : null),
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      dob: user.dob,
      address: user.address,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}
