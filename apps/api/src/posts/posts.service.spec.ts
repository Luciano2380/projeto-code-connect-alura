import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { TagsService } from '../tags/tags.service';
import { CreatePostDto } from './dto/create-post.dto';
import { QueryPostsDto } from './dto/query-posts.dto';
import { PostsService } from './posts.service';

describe('PostsService', () => {
  let service: PostsService;
  let prisma: {
    post: {
      findMany: jest.Mock;
      findUnique: jest.Mock;
      count: jest.Mock;
      create: jest.Mock<Promise<unknown>, [{ data: Record<string, unknown> }]>;
    };
    tag: { findMany: jest.Mock };
    like: { findMany: jest.Mock };
    $queryRaw: jest.Mock;
  };
  let tagsService: { findOrCreateManyByName: jest.Mock };

  const buildPost = (overrides: Partial<Record<string, unknown>> = {}) => ({
    id: 'post-1',
    title: 'React zero to hero',
    description: 'Um projeto completo de React',
    code: null,
    thumbnailUrl: null,
    authorId: 'author-1',
    author: { id: 'author-1', name: 'Ada Lovelace', avatarUrl: null },
    tags: [],
    _count: { comments: 0, likes: 0 },
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  });

  beforeEach(async () => {
    prisma = {
      post: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        count: jest.fn(),
        create: jest.fn<
          Promise<unknown>,
          [{ data: Record<string, unknown> }]
        >(),
      },
      tag: { findMany: jest.fn() },
      like: { findMany: jest.fn() },
      $queryRaw: jest.fn(),
    };
    tagsService = { findOrCreateManyByName: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        { provide: PrismaService, useValue: prisma },
        { provide: TagsService, useValue: tagsService },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  describe('findAll', () => {
    const baseQuery: QueryPostsDto = { sort: 'recent', page: 1, limit: 10 };

    it('lists posts with pagination meta and likedByMe=false when anonymous', async () => {
      prisma.post.findMany.mockResolvedValue([buildPost()]);
      prisma.post.count.mockResolvedValue(1);

      const result = await service.findAll(baseQuery);

      expect(result.data).toHaveLength(1);
      expect(result.data[0].likedByMe).toBe(false);
      expect(result.meta).toEqual({
        page: 1,
        limit: 10,
        total: 1,
        totalPages: 1,
      });
      expect(prisma.like.findMany).not.toHaveBeenCalled();
    });

    it('marks likedByMe=true for posts liked by the current user', async () => {
      prisma.post.findMany.mockResolvedValue([buildPost()]);
      prisma.post.count.mockResolvedValue(1);
      prisma.like.findMany.mockResolvedValue([{ postId: 'post-1' }]);

      const result = await service.findAll(baseQuery, 'user-1');

      expect(result.data[0].likedByMe).toBe(true);
    });

    it('runs a full-text search and short-circuits when nothing matches', async () => {
      prisma.$queryRaw.mockResolvedValue([]);

      const result = await service.findAll({
        ...baseQuery,
        search: 'inexistente',
      });

      expect(result).toEqual({
        data: [],
        meta: { page: 1, limit: 10, total: 0, totalPages: 1 },
      });
      expect(prisma.post.findMany).not.toHaveBeenCalled();
    });

    it('short-circuits when a requested tag does not exist', async () => {
      prisma.tag.findMany.mockResolvedValue([]);

      const result = await service.findAll({
        ...baseQuery,
        tags: ['inexistente'],
      });

      expect(result.data).toEqual([]);
      expect(prisma.post.findMany).not.toHaveBeenCalled();
    });

    it('orders by likes count when sort=popular', async () => {
      prisma.post.findMany.mockResolvedValue([]);
      prisma.post.count.mockResolvedValue(0);

      await service.findAll({ ...baseQuery, sort: 'popular' });

      expect(prisma.post.findMany).toHaveBeenCalledWith(
        expect.objectContaining({ orderBy: { likes: { _count: 'desc' } } }),
      );
    });
  });

  describe('findOne', () => {
    it('throws NotFoundException when the post does not exist', async () => {
      prisma.post.findUnique.mockResolvedValue(null);

      await expect(service.findOne('missing-id')).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });

    it('returns the post detail with code included', async () => {
      prisma.post.findUnique.mockResolvedValue(
        buildPost({ code: 'const x = 1;' }),
      );

      const result = await service.findOne('post-1');

      expect(result.code).toBe('const x = 1;');
    });
  });

  describe('create', () => {
    it('creates a post and resolves tags via find-or-create', async () => {
      const dto: CreatePostDto = {
        title: 'Novo projeto',
        description: 'Descrição do projeto',
        tags: ['React'],
      };
      tagsService.findOrCreateManyByName.mockResolvedValue([
        { id: 'tag-1', name: 'React' },
      ]);
      prisma.post.create.mockResolvedValue(
        buildPost({
          tags: [{ tagId: 'tag-1', tag: { id: 'tag-1', name: 'React' } }],
        }),
      );

      const result = await service.create(dto, 'author-1');

      expect(tagsService.findOrCreateManyByName).toHaveBeenCalledWith([
        'React',
      ]);
      const createArgs = prisma.post.create.mock.calls[0][0];
      expect(createArgs.data.authorId).toBe('author-1');
      expect(createArgs.data.tags).toEqual({ create: [{ tagId: 'tag-1' }] });
      expect(result.tags).toEqual(['React']);
      expect(result.likedByMe).toBe(false);
    });
  });
});
