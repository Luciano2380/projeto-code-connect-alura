import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { OptionalCurrentUser } from '../auth/decorators/optional-current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/guards/optional-jwt-auth.guard';
import type { User } from '../users/entities/user.entity';
import { CommentsService } from './comments.service';
import { CommentResponseDto } from './dto/comment-response.dto';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CreatePostDto } from './dto/create-post.dto';
import { LikeResponseDto } from './dto/like-response.dto';
import { PostDetailResponseDto } from './dto/post-detail-response.dto';
import { PostsListResponseDto } from './dto/posts-list-response.dto';
import { QueryPostsDto } from './dto/query-posts.dto';
import { LikesService } from './likes.service';
import { PostsService } from './posts.service';

@ApiTags('posts')
@Controller('posts')
export class PostsController {
  constructor(
    private readonly postsService: PostsService,
    private readonly commentsService: CommentsService,
    private readonly likesService: LikesService,
  ) {}

  @Get()
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOkResponse({ type: PostsListResponseDto })
  findAll(
    @Query() query: QueryPostsDto,
    @OptionalCurrentUser() user?: User,
  ): Promise<PostsListResponseDto> {
    return this.postsService.findAll(query, user?.id);
  }

  @Get(':id')
  @UseGuards(OptionalJwtAuthGuard)
  @ApiOkResponse({ type: PostDetailResponseDto })
  @ApiNotFoundResponse({ description: 'Post não encontrado' })
  findOne(
    @Param('id') id: string,
    @OptionalCurrentUser() user?: User,
  ): Promise<PostDetailResponseDto> {
    return this.postsService.findOne(id, user?.id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiCreatedResponse({ type: PostDetailResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
  create(
    @Body() dto: CreatePostDto,
    @CurrentUser() user: User,
  ): Promise<PostDetailResponseDto> {
    return this.postsService.create(dto, user.id);
  }

  @Get(':id/comments')
  @ApiOkResponse({ type: CommentResponseDto, isArray: true })
  @ApiNotFoundResponse({ description: 'Post não encontrado' })
  findComments(@Param('id') id: string): Promise<CommentResponseDto[]> {
    return this.commentsService.findAllByPost(id);
  }

  @Post(':id/comments')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiCreatedResponse({ type: CommentResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
  @ApiNotFoundResponse({ description: 'Post não encontrado' })
  createComment(
    @Param('id') id: string,
    @Body() dto: CreateCommentDto,
    @CurrentUser() user: User,
  ): Promise<CommentResponseDto> {
    return this.commentsService.create(id, dto, user.id);
  }

  @Post(':id/likes')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ type: LikeResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
  @ApiNotFoundResponse({ description: 'Post não encontrado' })
  like(
    @Param('id') id: string,
    @CurrentUser() user: User,
  ): Promise<LikeResponseDto> {
    return this.likesService.like(id, user.id);
  }

  @Delete(':id/likes')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOkResponse({ type: LikeResponseDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido' })
  @ApiNotFoundResponse({ description: 'Post não encontrado' })
  unlike(
    @Param('id') id: string,
    @CurrentUser() user: User,
  ): Promise<LikeResponseDto> {
    return this.likesService.unlike(id, user.id);
  }
}
