import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

interface AuthResponseBody {
  access_token: string;
}

interface PostResponseBody {
  id: string;
  title: string;
  tags: string[];
  likesCount: number;
  commentsCount: number;
  likedByMe: boolean;
  code?: string | null;
}

interface PostsListResponseBody {
  data: PostResponseBody[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}

interface CommentResponseBody {
  id: string;
  content: string;
}

interface LikeResponseBody {
  likesCount: number;
  likedByMe: boolean;
}

describe('Posts (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  const author = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'senha123',
  };
  const otherUser = {
    name: 'Grace Hopper',
    email: 'grace@example.com',
    password: 'senha123',
  };

  async function registerAndLogin(user: typeof author): Promise<string> {
    await request(app.getHttpServer()).post('/users').send(user).expect(201);
    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: user.email, password: user.password })
      .expect(200);
    return (loginResponse.body as AuthResponseBody).access_token;
  }

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    prisma = app.get(PrismaService);
    await prisma.like.deleteMany();
    await prisma.comment.deleteMany();
    await prisma.postTag.deleteMany();
    await prisma.post.deleteMany();
    await prisma.tag.deleteMany();
    await prisma.user.deleteMany();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('POST /posts', () => {
    it('returns 401 without a token', async () => {
      await request(app.getHttpServer())
        .post('/posts')
        .send({ title: 'Novo projeto', description: 'Descrição do projeto' })
        .expect(401);
    });

    it('creates a post for the authenticated user, resolving tags', async () => {
      const token = await registerAndLogin(author);

      const response = await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'React zero to hero',
          description: 'Um projeto completo de React',
          code: 'const sum = (a, b) => a + b;',
          tags: ['React', 'Front-end'],
        })
        .expect(201);

      const body = response.body as PostResponseBody;
      expect(body.title).toBe('React zero to hero');
      expect(body.tags.sort()).toEqual(['Front-end', 'React']);
      expect(body.code).toBe('const sum = (a, b) => a + b;');
      expect(body.likesCount).toBe(0);
      expect(body.commentsCount).toBe(0);
    });
  });

  describe('GET /posts', () => {
    it('lists posts publicly, without a code field, and likedByMe=false when anonymous', async () => {
      const token = await registerAndLogin(author);
      await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'React zero to hero',
          description: 'Descrição',
          tags: ['React'],
        })
        .expect(201);

      const response = await request(app.getHttpServer())
        .get('/posts')
        .expect(200);

      const body = response.body as PostsListResponseBody;
      expect(body.data).toHaveLength(1);
      expect(body.data[0]).not.toHaveProperty('code');
      expect(body.data[0].likedByMe).toBe(false);
      expect(body.meta.total).toBe(1);
    });

    it('filters by full-text search on title/description', async () => {
      const token = await registerAndLogin(author);
      await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'React zero to hero', description: 'Hooks avançados' })
        .expect(201);
      await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'API em NestJS', description: 'Backend com Prisma' })
        .expect(201);

      const response = await request(app.getHttpServer())
        .get('/posts')
        .query({ search: 'NestJS' })
        .expect(200);

      const body = response.body as PostsListResponseBody;
      expect(body.data).toHaveLength(1);
      expect(body.data[0].title).toBe('API em NestJS');
    });

    it('filters posts that have all the requested tags (AND semantics)', async () => {
      const token = await registerAndLogin(author);
      await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Post 1', description: 'Descrição 1', tags: ['React'] })
        .expect(201);
      await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({
          title: 'Post 2',
          description: 'Descrição 2',
          tags: ['React', 'Front-end'],
        })
        .expect(201);

      const response = await request(app.getHttpServer())
        .get('/posts')
        .query({ tags: 'React,Front-end' })
        .expect(200);

      const body = response.body as PostsListResponseBody;
      expect(body.data).toHaveLength(1);
      expect(body.data[0].title).toBe('Post 2');
    });
  });

  describe('GET /posts/:id', () => {
    it('returns 404 for a non-existent post', async () => {
      await request(app.getHttpServer())
        .get('/posts/00000000-0000-0000-0000-000000000000')
        .expect(404);
    });

    it('returns likedByMe=true for the authenticated user after liking the post', async () => {
      const token = await registerAndLogin(author);
      const createResponse = await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'React zero to hero', description: 'Descrição' })
        .expect(201);
      const postId = (createResponse.body as PostResponseBody).id;

      await request(app.getHttpServer())
        .post(`/posts/${postId}/likes`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      const response = await request(app.getHttpServer())
        .get(`/posts/${postId}`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect((response.body as PostResponseBody).likedByMe).toBe(true);
    });
  });

  describe('likes', () => {
    it('is idempotent: liking twice keeps the count at 1', async () => {
      const token = await registerAndLogin(author);
      const createResponse = await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'React zero to hero', description: 'Descrição' })
        .expect(201);
      const postId = (createResponse.body as PostResponseBody).id;

      await request(app.getHttpServer())
        .post(`/posts/${postId}/likes`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);
      const second = await request(app.getHttpServer())
        .post(`/posts/${postId}/likes`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect((second.body as LikeResponseBody).likesCount).toBe(1);

      const unlikeResponse = await request(app.getHttpServer())
        .delete(`/posts/${postId}/likes`)
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(unlikeResponse.body as LikeResponseBody).toEqual({
        likesCount: 0,
        likedByMe: false,
      });
    });

    it('returns 401 without a token', async () => {
      const token = await registerAndLogin(author);
      const createResponse = await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'React zero to hero', description: 'Descrição' })
        .expect(201);
      const postId = (createResponse.body as PostResponseBody).id;

      await request(app.getHttpServer())
        .post(`/posts/${postId}/likes`)
        .expect(401);
    });
  });

  describe('comments', () => {
    it('lists and creates comments; anonymous cannot comment', async () => {
      const token = await registerAndLogin(author);
      const createResponse = await request(app.getHttpServer())
        .post('/posts')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'React zero to hero', description: 'Descrição' })
        .expect(201);
      const postId = (createResponse.body as PostResponseBody).id;

      await request(app.getHttpServer())
        .post(`/posts/${postId}/comments`)
        .send({ content: 'Sem estar logado' })
        .expect(401);

      const otherToken = await registerAndLogin(otherUser);
      await request(app.getHttpServer())
        .post(`/posts/${postId}/comments`)
        .set('Authorization', `Bearer ${otherToken}`)
        .send({ content: 'Muito bom!' })
        .expect(201);

      const response = await request(app.getHttpServer())
        .get(`/posts/${postId}/comments`)
        .expect(200);

      const body = response.body as CommentResponseBody[];
      expect(body).toHaveLength(1);
      expect(body[0].content).toBe('Muito bom!');
    });

    it('returns 404 when commenting on a non-existent post', async () => {
      const token = await registerAndLogin(author);

      await request(app.getHttpServer())
        .post('/posts/00000000-0000-0000-0000-000000000000/comments')
        .set('Authorization', `Bearer ${token}`)
        .send({ content: 'Oi' })
        .expect(404);
    });
  });
});
