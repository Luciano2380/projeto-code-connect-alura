import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Tag[]> {
    return this.prisma.tag.findMany({ orderBy: { name: 'asc' } });
  }

  /**
   * Find-or-create case-insensitive: evita duplicatas óbvias ("React" vs "react")
   * ao aceitar tags livres na criação de posts.
   */
  async findOrCreateManyByName(names: string[]): Promise<Tag[]> {
    const uniqueNames = [
      ...new Set(names.map((name) => name.trim()).filter(Boolean)),
    ];
    if (uniqueNames.length === 0) {
      return [];
    }

    const existing = await this.prisma.tag.findMany({
      where: {
        name: { in: uniqueNames, mode: 'insensitive' },
      },
    });

    const existingLowerNames = new Set(
      existing.map((tag) => tag.name.toLowerCase()),
    );
    const namesToCreate = uniqueNames.filter(
      (name) => !existingLowerNames.has(name.toLowerCase()),
    );

    const created = await Promise.all(
      namesToCreate.map((name) => this.prisma.tag.create({ data: { name } })),
    );

    return [...existing, ...created];
  }
}
