import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreatePostDto {
  @ApiProperty({ example: 'React zero to hero', minLength: 2, maxLength: 150 })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  title: string;

  @ApiProperty({
    example:
      'Um projeto que percorre desde o básico até hooks avançados em React.',
    minLength: 2,
    maxLength: 2000,
  })
  @IsString()
  @MinLength(2)
  @MaxLength(2000)
  description: string;

  @ApiProperty({
    required: false,
    example: 'const sum = (a, b) => a + b;',
    maxLength: 20000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20000)
  code?: string;

  @ApiProperty({
    required: false,
    description:
      'URL de uma imagem de thumbnail (não há upload de arquivo, apenas URL)',
    example: 'https://example.com/thumbnail.png',
    maxLength: 2048,
  })
  @IsOptional()
  @IsString()
  @MaxLength(2048)
  thumbnailUrl?: string;

  @ApiProperty({
    required: false,
    type: [String],
    example: ['React', 'Front-end'],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  tags?: string[];
}
