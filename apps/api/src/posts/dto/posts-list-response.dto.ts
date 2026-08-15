import { ApiProperty } from '@nestjs/swagger';
import { PaginationMetaDto } from './pagination-meta.dto';
import { PostSummaryResponseDto } from './post-summary-response.dto';

export class PostsListResponseDto {
  @ApiProperty({ type: [PostSummaryResponseDto] })
  data: PostSummaryResponseDto[];

  @ApiProperty({ type: PaginationMetaDto })
  meta: PaginationMetaDto;
}
