import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { TagResponseDto } from './dto/tag-response.dto';
import { TagsService } from './tags.service';

@ApiTags('tags')
@Controller('tags')
export class TagsController {
  constructor(private readonly tagsService: TagsService) {}

  @Get()
  @ApiOkResponse({ type: TagResponseDto, isArray: true })
  async findAll(): Promise<TagResponseDto[]> {
    const tags = await this.tagsService.findAll();
    return tags.map((tag) => TagResponseDto.fromEntity(tag));
  }
}
