import { Test, TestingModule } from '@nestjs/testing';
import { UserRole } from './dto/create-user.dto.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all users when no role filter is provided', () => {
    const users = controller.findAll();
    expect(users.length).toBe(4);
  });

  it('should filter users by role query param', () => {
    const admins = controller.findAll('admin');
    expect(admins.length).toBe(2);
    expect(admins.every((user) => user.role === UserRole.ADMIN)).toBe(true);
  });

  it('should create a new user', () => {
    const created = controller.create({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: UserRole.ADMIN,
    });
    expect(created).toEqual({
      id: 5,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      role: UserRole.ADMIN,
    });
  });
});
