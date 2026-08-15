import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LikeResponseDto } from './dto/like-response.dto';

@Injectable()
export class LikesService {
  constructor(private readonly prisma: PrismaService) {}

  async like(postId: string, userId: string): Promise<LikeResponseDto> {
    await this.ensurePostExists(postId);
    await this.prisma.like.upsert({
      where: { postId_userId: { postId, userId } },
      create: { postId, userId },
      update: {},
    });
    return this.buildResponse(postId, true);
  }

  async unlike(postId: string, userId: string): Promise<LikeResponseDto> {
    await this.ensurePostExists(postId);
    await this.prisma.like.deleteMany({ where: { postId, userId } });
    return this.buildResponse(postId, false);
  }

  private async buildResponse(
    postId: string,
    likedByMe: boolean,
  ): Promise<LikeResponseDto> {
    const likesCount = await this.prisma.like.count({ where: { postId } });
    return { likesCount, likedByMe };
  }

  private async ensurePostExists(postId: string): Promise<void> {
    const count = await this.prisma.post.count({ where: { id: postId } });
    if (count === 0) {
      throw new NotFoundException('Post não encontrado');
    }
  }
}
