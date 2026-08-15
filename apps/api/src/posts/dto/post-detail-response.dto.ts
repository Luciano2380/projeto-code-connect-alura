import { ApiProperty } from '@nestjs/swagger';
import { PostSummaryResponseDto } from './post-summary-response.dto';
import { PostWithRelations } from '../posts.types';

export class PostDetailResponseDto extends PostSummaryResponseDto {
  @ApiProperty({ example: 'const sum = (a, b) => a + b;', nullable: true })
  code: string | null;

  static override fromEntity(
    post: PostWithRelations,
    likedByMe: boolean,
  ): PostDetailResponseDto {
    const summary = PostSummaryResponseDto.fromEntity(post, likedByMe);
    const dto = new PostDetailResponseDto();
    Object.assign(dto, summary);
    dto.code = post.code;
    return dto;
  }
}
