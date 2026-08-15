import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { LikesService } from './likes.service';

describe('LikesService', () => {
  let service: LikesService;
  let prisma: {
    post: { count: jest.Mock };
    like: { upsert: jest.Mock; deleteMany: jest.Mock; count: jest.Mock };
  };

  beforeEach(async () => {
    prisma = {
      post: { count: jest.fn() },
      like: { upsert: jest.fn(), deleteMany: jest.fn(), count: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [LikesService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<LikesService>(LikesService);
  });

  describe('like', () => {
    it('throws NotFoundException when the post does not exist', async () => {
      prisma.post.count.mockResolvedValue(0);

      await expect(
        service.like('missing-post', 'user-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('upserts the like idempotently and returns the updated count', async () => {
      prisma.post.count.mockResolvedValue(1);
      prisma.like.count.mockResolvedValue(5);

      const result = await service.like('post-1', 'user-1');

      expect(prisma.like.upsert).toHaveBeenCalledWith({
        where: { postId_userId: { postId: 'post-1', userId: 'user-1' } },
        create: { postId: 'post-1', userId: 'user-1' },
        update: {},
      });
      expect(result).toEqual({ likesCount: 5, likedByMe: true });
    });
  });

  describe('unlike', () => {
    it('throws NotFoundException when the post does not exist', async () => {
      prisma.post.count.mockResolvedValue(0);

      await expect(
        service.unlike('missing-post', 'user-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('removes the like idempotently and returns the updated count', async () => {
      prisma.post.count.mockResolvedValue(1);
      prisma.like.count.mockResolvedValue(4);

      const result = await service.unlike('post-1', 'user-1');

      expect(prisma.like.deleteMany).toHaveBeenCalledWith({
        where: { postId: 'post-1', userId: 'user-1' },
      });
      expect(result).toEqual({ likesCount: 4, likedByMe: false });
    });
  });
});
