import {
  BadRequestException,
  Injectable,
  OnModuleInit,
  UnauthorizedException
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Role } from 'src/enums/role.enum';
import { AuthenticatedUser } from 'src/types';
import { AdminEntity } from '../admin/entities/admin.entity';
import { UserEntity } from '../user/entities/user.entity';
import { UserService } from '../user/user.service';
import { AdminLoginDto } from './dto/admin-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    @InjectRepository(AdminEntity)
    private readonly adminRepository: Repository<AdminEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>
  ) {}

  async onModuleInit() {
    await this.ensureDefaultAdmin();
  }

  async register(payload: RegisterDto) {
    const user = await this.userService.createUser({
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      password: await this.hashPassword(payload.password),
      role: Role.USER
    });

    user.isVerified = true;
    const savedUser = await this.userRepository.save(user);

    return this.buildUserAuthResponse(savedUser);
  }

  async login(payload: LoginDto) {
    const user = await this.userService.findByEmailOrPhoneWithPassword(payload.email);

    if (!user?.password) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(payload.password, user.password);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.buildUserAuthResponse(user);
  }

  async sendOtp(payload: SendOtpDto) {
    const otp = this.generateOtp();
    const otpExpiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const existingUser = await this.userService.findByPhone(payload.phone);

    let user: UserEntity;

    if (existingUser) {
      existingUser.name = payload.name ?? existingUser.name;
      existingUser.email = payload.email ?? existingUser.email;
      existingUser.otp = otp;
      existingUser.otpExpiresAt = otpExpiresAt;
      user = await this.userRepository.save(existingUser);
    } else {
      user = await this.userService.createUser({
        phone: payload.phone,
        name: payload.name,
        email: payload.email,
        otp,
        otpExpiresAt
      });
    }

    return {
      message: 'OTP sent successfully',
      otp: user.otp,
      phone: user.phone
    };
  }

  async verifyOtp(payload: VerifyOtpDto) {
    const user = await this.userService.findByPhone(payload.phone);

    if (!user || !user.otp || !user.otpExpiresAt) {
      throw new UnauthorizedException('OTP has not been requested for this phone number');
    }

    if (user.otp !== payload.otp) {
      throw new UnauthorizedException('Invalid OTP');
    }

    if (user.otpExpiresAt.getTime() < Date.now()) {
      throw new UnauthorizedException('OTP has expired');
    }

    user.isVerified = true;
    user.otp = null;
    user.otpExpiresAt = null;

    const savedUser = await this.userRepository.save(user);
    return this.buildUserAuthResponse(savedUser);
  }

  async adminLogin(payload: AdminLoginDto) {
    const admin = await this.adminRepository
      .createQueryBuilder('admin')
      .addSelect('admin.password')
      .where('LOWER(admin.email) = LOWER(:email)', {
        email: payload.email.trim()
      })
      .getOne();

    if (!admin?.password || !admin.isActive) {
      throw new UnauthorizedException('Invalid admin credentials');
    }

    const passwordMatches = await bcrypt.compare(payload.password, admin.password);

    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid admin credentials');
    }

    return this.buildAdminAuthResponse(admin);
  }

  async getCurrentUser(user: AuthenticatedUser) {
    if (user.accountType === 'admin') {
      const admin = await this.adminRepository.findOne({
        where: {
          id: user.id
        }
      });

      if (!admin) {
        throw new UnauthorizedException('Admin account not found');
      }

      return {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        accountType: 'admin',
        isActive: admin.isActive,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt
      };
    }

    const currentUser = await this.userService.findByIdOrFail(user.id);
    return {
      ...this.userService.toProfileResponse(currentUser),
      accountType: 'user'
    };
  }

  private async ensureDefaultAdmin() {
    const email = this.configService.get<string>('ADMIN_EMAIL');
    const password = this.configService.get<string>('ADMIN_PASSWORD');

    if (!email || !password) {
      return;
    }

    const existingAdmin = await this.adminRepository.findOne({
      where: {
        email: email.trim().toLowerCase()
      }
    });

    if (existingAdmin) {
      return;
    }

    const admin = this.adminRepository.create({
      name: this.configService.get<string>('ADMIN_NAME') ?? 'Platform Admin',
      email: email.trim().toLowerCase(),
      password: await this.hashPassword(password),
      role: Role.ADMIN,
      isActive: true
    });

    await this.adminRepository.save(admin);
  }

  private async hashPassword(password: string) {
    return bcrypt.hash(password, 10);
  }

  private generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  private buildUserAuthResponse(user: UserEntity) {
    const payload: JwtPayload = {
      sub: user.id,
      phone: user.phone,
      email: user.email,
      role: user.role,
      accountType: 'user'
    };
    const token = this.jwtService.sign(payload);

    return {
      token,
      accessToken: token,
      tokenType: 'Bearer',
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN') ?? '7d',
      user: this.mapAuthUser(user)
    };
  }

  private buildAdminAuthResponse(admin: AdminEntity) {
    if (!admin.email) {
      throw new BadRequestException('Admin account is missing an email address');
    }

    const payload: JwtPayload = {
      sub: admin.id,
      email: admin.email,
      role: admin.role,
      accountType: 'admin'
    };

    return {
      accessToken: this.jwtService.sign(payload),
      tokenType: 'Bearer',
      expiresIn: this.configService.get<string>('JWT_EXPIRES_IN') ?? '1d',
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        isActive: admin.isActive,
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt
      }
    };
  }

  private mapAuthUser(user: UserEntity) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role
    };
  }
}
