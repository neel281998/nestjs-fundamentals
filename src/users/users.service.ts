import { Injectable } from '@nestjs/common';
import { CreateUserDto, UserRole } from './dto/create-user.dto.js';
import type { User } from './interfaces/user.interface.js';

@Injectable()
export class UsersService {
  private readonly users: User[] = [
    {
      id: 1,
      name: 'Aarav Mehta',
      email: 'aarav.mehta@example.com',
      role: UserRole.ADMIN,
    },
    {
      id: 2,
      name: 'Ananya Verma',
      email: 'ananya.verma@example.com',
      role: UserRole.USER,
    },
    {
      id: 3,
      name: 'Rohan Kapoor',
      email: 'rohan.kapoor@example.com',
      role: UserRole.ADMIN,
    },
    {
      id: 4,
      name: 'Neha Singh',
      email: 'neha.singh@example.com',
      role: UserRole.MODERATOR,
    },
  ];

  private nextId = 5;

  findAll(role?: string): User[] {
    if (role) {
      const normalizedRole = role.toLowerCase();
      return this.users.filter(
        (user) => user.role.toLowerCase() === normalizedRole,
      );
    }
    return this.users;
  }

  create(createUserDto: CreateUserDto): User {
    const newUser: User = {
      id: this.nextId++,
      name: createUserDto.name,
      email: createUserDto.email,
      role: createUserDto.role,
    };
    this.users.push(newUser);
    return newUser;
  }
}
