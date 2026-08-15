import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { CommentsService } from './comments.service';

describe('CommentsService', () => {
  let service: CommentsService;
  let prisma: {
    post: { count: jest.Mock };
    comment: { findMany: jest.Mock; create: jest.Mock };
  };

  const author = { id: 'author-1', name: 'Ada Lovelace', avatarUrl: null };

  beforeEach(async () => {
    prisma = {
      post: { count: jest.fn() },
      comment: { findMany: jest.fn(), create: jest.fn() },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommentsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<CommentsService>(CommentsService);
  });

  describe('findAllByPost', () => {
    it('throws NotFoundException when the post does not exist', async () => {
      prisma.post.count.mockResolvedValue(0);

      await expect(
        service.findAllByPost('missing-post'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('returns comments ordered by creation date', async () => {
      prisma.post.count.mockResolvedValue(1);
      prisma.comment.findMany.mockResolvedValue([
        { id: 'c1', content: 'Muito bom!', author, createdAt: new Date() },
      ]);

      const result = await service.findAllByPost('post-1');

      expect(result).toHaveLength(1);
      expect(prisma.comment.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ orderBy: { createdAt: 'asc' } }),
      );
    });
  });

  describe('create', () => {
    it('throws NotFoundException when the post does not exist', async () => {
      prisma.post.count.mockResolvedValue(0);

      await expect(
        service.create('missing-post', { content: 'Oi' }, 'author-1'),
      ).rejects.toBeInstanceOf(NotFoundException);
    });

    it('creates a comment for an existing post', async () => {
      prisma.post.count.mockResolvedValue(1);
      prisma.comment.create.mockResolvedValue({
        id: 'c1',
        content: 'Muito bom!',
        author,
        createdAt: new Date(),
      });

      const result = await service.create(
        'post-1',
        { content: 'Muito bom!' },
        'author-1',
      );

      expect(result.content).toBe('Muito bom!');
      expect(prisma.comment.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: {
            content: 'Muito bom!',
            postId: 'post-1',
            authorId: 'author-1',
          },
        }),
      );
    });
  });
});
