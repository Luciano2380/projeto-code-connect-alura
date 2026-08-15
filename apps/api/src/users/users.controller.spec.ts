import { Test, TestingModule } from '@nestjs/testing';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

describe('UsersController', () => {
  let controller: UsersController;
  let usersService: { create: jest.Mock };

  const user: User = {
    id: 'user-id',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'hashed-password',
    avatarUrl: null,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
  };

  beforeEach(async () => {
    usersService = { create: jest.fn().mockResolvedValue(user) };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [{ provide: UsersService, useValue: usersService }],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  describe('create', () => {
    it('delegates to UsersService and returns a response without the password', async () => {
      const dto: CreateUserDto = {
        name: user.name,
        email: user.email,
        password: 'senha123',
      };

      const result = await controller.create(dto);

      expect(usersService.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      });
      expect(result).not.toHaveProperty('password');
    });
  });

  describe('getMe', () => {
    it('returns the current user without the password', () => {
      const result = controller.getMe(user);

      expect(result).toEqual({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      });
      expect(result).not.toHaveProperty('password');
    });
  });
});
