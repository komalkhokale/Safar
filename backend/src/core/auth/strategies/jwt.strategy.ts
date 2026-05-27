import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/core/user/entities/user.entity';
import { JwtPayload } from '../interfaces/jwt-payload.interface';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.getOrThrow<string>('jwt.secret')
    });
  }

  async validate(payload: JwtPayload) {
    const user =
      payload.accountType === 'user'
        ? await this.findUserFromPayload(payload)
        : null;

    if (payload.accountType === 'user' && !user) {
      throw new UnauthorizedException('User account not found');
    }

    const role = user?.role ?? payload.role;

    return {
      id: user?.id ?? payload.sub,
      email: user?.email ?? payload.email,
      phone: user?.phone ?? payload.phone,
      role,
      roles: [role],
      accountType: payload.accountType
    };
  }

  private async findUserFromPayload(payload: JwtPayload) {
    const query = this.userRepository.createQueryBuilder('user');
    const clauses: string[] = [];
    const parameters: Record<string, string> = {};

    if (payload.sub) {
      clauses.push('user.id = :id');
      parameters.id = payload.sub;
    }

    if (payload.email?.trim()) {
      clauses.push('LOWER(user.email) = LOWER(:email)');
      parameters.email = payload.email.trim();
    }

    if (payload.phone?.trim()) {
      clauses.push('user.phone = :phone');
      parameters.phone = payload.phone.trim();
    }

    if (clauses.length === 0) {
      return null;
    }

    return query.where(clauses.join(' OR '), parameters).getOne();
  }
}
