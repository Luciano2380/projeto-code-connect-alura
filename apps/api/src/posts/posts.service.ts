import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { TagsService } from '../tags/tags.service';
import { CreatePostDto } from './dto/create-post.dto';
import { PostDetailResponseDto } from './dto/post-detail-response.dto';
import { PostSummaryResponseDto } from './dto/post-summary-response.dto';
import { PostsListResponseDto } from './dto/posts-list-response.dto';
import { QueryPostsDto } from './dto/query-posts.dto';
import { postWithRelationsInclude } from './posts.types';

@Injectable()
export class PostsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tagsService: TagsService,
  ) {}

  async findAll(
    query: QueryPostsDto,
    currentUserId?: string,
  ): Promise<PostsListResponseDto> {
    const { search, tags, sort, page, limit } = query;

    const where: Prisma.PostWhereInput = {};

    if (search) {
      const matchingIds = await this.searchIds(search);
      if (matchingIds.length === 0) {
        return { data: [], meta: this.buildMeta(page, limit, 0) };
      }
      where.id = { in: matchingIds };
    }

    if (tags && tags.length > 0) {
      const matchingTags = await this.prisma.tag.findMany({
        where: { name: { in: tags, mode: 'insensitive' } },
      });
      if (matchingTags.length < tags.length) {
        // pelo menos uma tag pedida não existe -> nenhum post pode ter todas
        return { data: [], meta: this.buildMeta(page, limit, 0) };
      }
      where.AND = matchingTags.map((tag) => ({
        tags: { some: { tagId: tag.id } },
      }));
    }

    const orderBy: Prisma.PostOrderByWithRelationInput =
      sort === 'popular'
        ? { likes: { _count: 'desc' } }
        : { createdAt: 'desc' };

    const [posts, total] = await Promise.all([
      this.prisma.post.findMany({
        where,
        include: postWithRelationsInclude,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.post.count({ where }),
    ]);

    const likedPostIds = await this.likedPostIds(
      posts.map((post) => post.id),
      currentUserId,
    );

    return {
      data: posts.map((post) =>
        PostSummaryResponseDto.fromEntity(post, likedPostIds.has(post.id)),
      ),
      meta: this.buildMeta(page, limit, total),
    };
  }

  async findOne(
    id: string,
    currentUserId?: string,
  ): Promise<PostDetailResponseDto> {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: postWithRelationsInclude,
    });
    if (!post) {
      throw new NotFoundException('Post não encontrado');
    }

    const likedPostIds = await this.likedPostIds([post.id], currentUserId);
    return PostDetailResponseDto.fromEntity(post, likedPostIds.has(post.id));
  }

  async create(
    dto: CreatePostDto,
    authorId: string,
  ): Promise<PostDetailResponseDto> {
    const tags = await this.tagsService.findOrCreateManyByName(dto.tags ?? []);

    const post = await this.prisma.post.create({
      data: {
        title: dto.title,
        description: dto.description,
        code: dto.code,
        thumbnailUrl: dto.thumbnailUrl,
        authorId,
        tags: { create: tags.map((tag) => ({ tagId: tag.id })) },
      },
      include: postWithRelationsInclude,
    });

    return PostDetailResponseDto.fromEntity(post, false);
  }

  /** Busca full-text nativa do Postgres (tsvector/tsquery), sem depender de preview features do Prisma. */
  private async searchIds(search: string): Promise<string[]> {
    const rows = await this.prisma.$queryRaw<{ id: string }[]>`
      SELECT id FROM posts
      WHERE to_tsvector('portuguese', title || ' ' || description)
            @@ plainto_tsquery('portuguese', ${search})
      ORDER BY ts_rank(
        to_tsvector('portuguese', title || ' ' || description),
        plainto_tsquery('portuguese', ${search})
      ) DESC
    `;
    return rows.map((row) => row.id);
  }

  private async likedPostIds(
    postIds: string[],
    userId?: string,
  ): Promise<Set<string>> {
    if (!userId || postIds.length === 0) {
      return new Set();
    }
    const likes = await this.prisma.like.findMany({
      where: { userId, postId: { in: postIds } },
      select: { postId: true },
    });
    return new Set(likes.map((like) => like.postId));
  }

  private buildMeta(page: number, limit: number, total: number) {
    return {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    };
  }
}
