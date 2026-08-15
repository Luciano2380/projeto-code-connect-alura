import { ApiProperty } from '@nestjs/swagger';
import { PostAuthorDto } from './post-author.dto';
import { PostWithRelations } from '../posts.types';

export class PostSummaryResponseDto {
  @ApiProperty({ example: 'b6f1c1a0-1234-4a5b-9c8d-abcdef123456' })
  id: string;

  @ApiProperty({ example: 'React zero to hero' })
  title: string;

  @ApiProperty({
    example: 'Um projeto que percorre desde o básico até hooks avançados.',
  })
  description: string;

  @ApiProperty({ example: 'https://example.com/thumbnail.png', nullable: true })
  thumbnailUrl: string | null;

  @ApiProperty({ type: [String], example: ['React', 'Front-end'] })
  tags: string[];

  @ApiProperty({ type: PostAuthorDto })
  author: PostAuthorDto;

  @ApiProperty({ example: 12 })
  likesCount: number;

  @ApiProperty({ example: 3 })
  commentsCount: number;

  @ApiProperty({ example: false })
  likedByMe: boolean;

  @ApiProperty({ example: '2026-08-14T12:00:00.000Z' })
  createdAt: Date;

  static fromEntity(
    post: PostWithRelations,
    likedByMe: boolean,
  ): PostSummaryResponseDto {
    const dto = new PostSummaryResponseDto();
    dto.id = post.id;
    dto.title = post.title;
    dto.description = post.description;
    dto.thumbnailUrl = post.thumbnailUrl;
    dto.tags = post.tags.map((postTag) => postTag.tag.name);
    dto.author = {
      id: post.author.id,
      name: post.author.name,
      avatarUrl: post.author.avatarUrl,
    };
    dto.likesCount = post._count.likes;
    dto.commentsCount = post._count.comments;
    dto.likedByMe = likedByMe;
    dto.createdAt = post.createdAt;
    return dto;
  }
}
