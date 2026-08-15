import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { TagsService } from './tags.service';

describe('TagsService', () => {
  let service: TagsService;
  const prismaMock = {
    tag: {
      findMany: jest.fn(),
      create: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TagsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<TagsService>(TagsService);
  });

  describe('findAll', () => {
    it('returns all tags ordered by name', async () => {
      prismaMock.tag.findMany.mockResolvedValue([{ id: '1', name: 'React' }]);

      const result = await service.findAll();

      expect(result).toEqual([{ id: '1', name: 'React' }]);
      expect(prismaMock.tag.findMany).toHaveBeenCalledWith({
        orderBy: { name: 'asc' },
      });
    });
  });

  describe('findOrCreateManyByName', () => {
    it('reuses existing tags case-insensitively and creates only the missing ones', async () => {
      prismaMock.tag.findMany.mockResolvedValue([{ id: '1', name: 'React' }]);
      prismaMock.tag.create.mockResolvedValue({ id: '2', name: 'Node' });

      const result = await service.findOrCreateManyByName(['react', 'Node']);

      expect(prismaMock.tag.findMany).toHaveBeenCalledWith({
        where: { name: { in: ['react', 'Node'], mode: 'insensitive' } },
      });
      expect(prismaMock.tag.create).toHaveBeenCalledWith({
        data: { name: 'Node' },
      });
      expect(result).toEqual([
        { id: '1', name: 'React' },
        { id: '2', name: 'Node' },
      ]);
    });

    it('returns an empty array when no names are given', async () => {
      const result = await service.findOrCreateManyByName([]);

      expect(result).toEqual([]);
      expect(prismaMock.tag.findMany).not.toHaveBeenCalled();
    });
  });
});
