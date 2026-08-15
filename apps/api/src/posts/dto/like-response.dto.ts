import { ApiProperty } from '@nestjs/swagger';

export class LikeResponseDto {
  @ApiProperty({ example: 12 })
  likesCount: number;

  @ApiProperty({ example: true })
  likedByMe: boolean;
}
