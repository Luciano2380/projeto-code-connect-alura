import { Test, TestingModule } from '@nestjs/testing';
import { User } from '../users/entities/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: { login: jest.Mock };

  const user: User = {
    id: 'user-id',
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'hashed-password',
    avatarUrl: null,
    createdAt: new Date(),
  };

  beforeEach(async () => {
    authService = {
      login: jest.fn().mockReturnValue({ access_token: 'signed-jwt' }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  describe('login', () => {
    it('delegates to AuthService.login using the authenticated user', () => {
      const result = controller.login(user);

      expect(authService.login).toHaveBeenCalledWith(user);
      expect(result).toEqual({ access_token: 'signed-jwt' });
    });
  });
});
