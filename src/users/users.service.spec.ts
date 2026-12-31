import { Test, TestingModule } from '@nestjs/testing';
import { UserRole } from './dto/create-user.dto.js';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return all seeded users', () => {
    const users = service.findAll();
    expect(users.length).toBe(4);
  });

  it('should filter users by role', () => {
    const admins = service.findAll('admin');
    expect(admins.length).toBe(2);
    expect(admins.every((user) => user.role === UserRole.ADMIN)).toBe(true);
  });

  it('should create and return a new user', () => {
    const created = service.create({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: UserRole.ADMIN,
    });
    expect(created.id).toBe(5);
    expect(created.name).toBe('Priya Sharma');
    expect(service.findAll().length).toBe(5);
  });
});
