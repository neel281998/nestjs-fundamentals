import { UserRole } from '../dto/create-user.dto.js';

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
