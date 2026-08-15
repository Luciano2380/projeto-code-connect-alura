import { ApiProperty } from '@nestjs/swagger';
import { PostAuthorDto } from './post-author.dto';
import { CommentWithAuthor } from '../posts.types';

export class CommentResponseDto {
  @ApiProperty({ example: 'b6f1c1a0-1234-4a5b-9c8d-abcdef123456' })
  id: string;

  @ApiProperty({ example: 'Achei muito bom seu código, parabéns!' })
  content: string;

  @ApiProperty({ type: PostAuthorDto })
  author: PostAuthorDto;

  @ApiProperty({ example: '2026-08-14T12:00:00.000Z' })
  createdAt: Date;

  static fromEntity(comment: CommentWithAuthor): CommentResponseDto {
    const dto = new CommentResponseDto();
    dto.id = comment.id;
    dto.content = comment.content;
    dto.author = {
      id: comment.author.id,
      name: comment.author.name,
      avatarUrl: comment.author.avatarUrl,
    };
    dto.createdAt = comment.createdAt;
    return dto;
  }
}
