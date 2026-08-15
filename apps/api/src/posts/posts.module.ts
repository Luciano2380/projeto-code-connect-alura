import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { TagsModule } from '../tags/tags.module';
import { CommentsService } from './comments.service';
import { LikesService } from './likes.service';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';

@Module({
  imports: [PrismaModule, TagsModule],
  controllers: [PostsController],
  providers: [PostsService, CommentsService, LikesService],
})
export class PostsModule {}
