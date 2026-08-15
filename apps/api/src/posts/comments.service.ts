import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CommentResponseDto } from './dto/comment-response.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { commentWithAuthorInclude } from './posts.types';

@Injectable()
export class CommentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAllByPost(postId: string): Promise<CommentResponseDto[]> {
    await this.ensurePostExists(postId);
    const comments = await this.prisma.comment.findMany({
      where: { postId },
      include: commentWithAuthorInclude,
      orderBy: { createdAt: 'asc' },
    });
    return comments.map((comment) => CommentResponseDto.fromEntity(comment));
  }

  async create(
    postId: string,
    dto: CreateCommentDto,
    authorId: string,
  ): Promise<CommentResponseDto> {
    await this.ensurePostExists(postId);
    const comment = await this.prisma.comment.create({
      data: { content: dto.content, postId, authorId },
      include: commentWithAuthorInclude,
    });
    return CommentResponseDto.fromEntity(comment);
  }

  private async ensurePostExists(postId: string): Promise<void> {
    const count = await this.prisma.post.count({ where: { id: postId } });
    if (count === 0) {
      throw new NotFoundException('Post não encontrado');
    }
  }
}
