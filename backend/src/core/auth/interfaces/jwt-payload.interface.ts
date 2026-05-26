import { Role } from 'src/enums/role.enum';

export interface JwtPayload {
  sub: string;
  email?: string | null;
  phone?: string | null;
  role: Role;
  accountType: 'user' | 'admin';
}
