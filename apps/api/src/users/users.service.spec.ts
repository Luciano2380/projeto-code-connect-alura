import { ConflictException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let prisma: {
    user: { create: jest.Mock; findUnique: jest.Mock };
  };

  const createUserDto: CreateUserDto = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'senha123',
  };

  beforeEach(async () => {
    prisma = {
      user: {
        create: jest.fn(),
        findUnique: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('creates a user with a hashed password', async () => {
      prisma.user.create.mockImplementation(
        ({
          data,
        }: {
          data: { name: string; email: string; password: string };
        }) =>
          Promise.resolve({
            id: 'user-id',
            name: data.name,
            email: data.email,
            password: data.password,
            createdAt: new Date(),
          }),
      );

      const user = await service.create(createUserDto);

      expect(user.id).toBeDefined();
      expect(user.name).toBe(createUserDto.name);
      expect(user.email).toBe(createUserDto.email);
      expect(user.password).not.toBe(createUserDto.password);
      expect(user.createdAt).toBeInstanceOf(Date);
    });

    it('throws ConflictException when the e-mail is already registered', async () => {
      prisma.user.create.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
          code: 'P2002',
          clientVersion: '6.19.3',
        }),
      );

      await expect(service.create(createUserDto)).rejects.toBeInstanceOf(
        ConflictException,
      );
    });
  });

  describe('findByEmail', () => {
    it('returns null when the e-mail does not exist', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      await expect(
        service.findByEmail('missing@example.com'),
      ).resolves.toBeNull();
    });

    it('returns the user when the e-mail exists', async () => {
      const user = {
        id: 'user-id',
        ...createUserDto,
        createdAt: new Date(),
      };
      prisma.user.findUnique.mockResolvedValue(user);

      await expect(service.findByEmail(createUserDto.email)).resolves.toEqual(
        user,
      );
    });
  });

  describe('findById', () => {
    it('returns null when the id does not exist', async () => {
      prisma.user.findUnique.mockResolvedValue(null);

      await expect(service.findById('missing-id')).resolves.toBeNull();
    });

    it('returns the user when the id exists', async () => {
      const user = {
        id: 'user-id',
        ...createUserDto,
        createdAt: new Date(),
      };
      prisma.user.findUnique.mockResolvedValue(user);

      await expect(service.findById(user.id)).resolves.toEqual(user);
    });
  });
});
