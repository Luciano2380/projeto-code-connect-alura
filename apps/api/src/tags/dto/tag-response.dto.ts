import { ApiProperty } from '@nestjs/swagger';
import { Tag } from '../entities/tag.entity';

export class TagResponseDto {
  @ApiProperty({ example: 'b6f1c1a0-1234-4a5b-9c8d-abcdef123456' })
  id: string;

  @ApiProperty({ example: 'React' })
  name: string;

  static fromEntity(tag: Tag): TagResponseDto {
    const dto = new TagResponseDto();
    dto.id = tag.id;
    dto.name = tag.name;
    return dto;
  }
}
