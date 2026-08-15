import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/entities/user.entity';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: { findByEmail: jest.Mock };
  let jwtService: { sign: jest.Mock };

  const password = 'senha123';
  let user: User;

  beforeEach(async () => {
    user = {
      id: 'user-id',
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      password: await bcrypt.hash(password, 10),
      avatarUrl: null,
      createdAt: new Date(),
    };

    usersService = { findByEmail: jest.fn() };
    jwtService = { sign: jest.fn().mockReturnValue('signed-jwt') };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  describe('validateUser', () => {
    it('returns the user when e-mail and password match', async () => {
      usersService.findByEmail.mockResolvedValue(user);

      const result = await service.validateUser(user.email, password);

      expect(result).toEqual(user);
    });

    it('returns null when the e-mail does not exist', async () => {
      usersService.findByEmail.mockResolvedValue(null);

      const result = await service.validateUser(
        'missing@example.com',
        password,
      );

      expect(result).toBeNull();
    });

    it('returns null when the password does not match', async () => {
      usersService.findByEmail.mockResolvedValue(user);

      const result = await service.validateUser(user.email, 'wrong-password');

      expect(result).toBeNull();
    });
  });

  describe('login', () => {
    it('signs a JWT payload with the user id and e-mail', () => {
      const result = service.login(user);

      expect(jwtService.sign).toHaveBeenCalledWith({
        sub: user.id,
        email: user.email,
      });
      expect(result).toEqual({ access_token: 'signed-jwt' });
    });
  });
});
