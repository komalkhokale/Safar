import { Role } from 'src/enums/role.enum';

export type Identifier = string | number;

export interface AuthenticatedUser {
  id: string;
  email?: string | null;
  phone?: string | null;
  role: Role;
  roles: Role[];
  accountType: 'user' | 'admin';
}
