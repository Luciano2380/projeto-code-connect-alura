import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

interface UserResponseBody {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  password?: string;
}

interface AuthResponseBody {
  access_token: string;
}

describe('Users (e2e)', () => {
  let app: INestApplication<App>;
  let prisma: PrismaService;

  const newUser = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'senha123',
  };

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
    await prisma.user.deleteMany();
  });

  afterEach(async () => {
    await app.close();
  });

  describe('POST /users', () => {
    it('creates a user and never returns the password', async () => {
      const response = await request(app.getHttpServer())
        .post('/users')
        .send(newUser)
        .expect(201);

      const body = response.body as UserResponseBody;
      expect(body).toMatchObject({
        name: newUser.name,
        email: newUser.email,
      });
      expect(body.id).toBeDefined();
      expect(body.password).toBeUndefined();
    });

    it('returns 409 when the e-mail is already registered', async () => {
      await request(app.getHttpServer())
        .post('/users')
        .send(newUser)
        .expect(201);

      await request(app.getHttpServer())
        .post('/users')
        .send(newUser)
        .expect(409);
    });

    it('returns 400 for an invalid payload', async () => {
      await request(app.getHttpServer())
        .post('/users')
        .send({ name: 'A', email: 'not-an-email', password: '123' })
        .expect(400);
    });

    it('returns 400 when extra, non-whitelisted fields are sent', async () => {
      await request(app.getHttpServer())
        .post('/users')
        .send({ ...newUser, isAdmin: true })
        .expect(400);
    });
  });

  describe('GET /users/me', () => {
    it('returns 401 without an Authorization header', async () => {
      await request(app.getHttpServer()).get('/users/me').expect(401);
    });

    it('returns 401 with an invalid token', async () => {
      await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);
    });

    it('returns the authenticated user with a valid token', async () => {
      await request(app.getHttpServer())
        .post('/users')
        .send(newUser)
        .expect(201);

      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: newUser.email, password: newUser.password })
        .expect(200);

      const { access_token } = loginResponse.body as AuthResponseBody;

      const response = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${access_token}`)
        .expect(200);

      const body = response.body as UserResponseBody;
      expect(body).toMatchObject({
        name: newUser.name,
        email: newUser.email,
      });
      expect(body.password).toBeUndefined();
    });
  });
});
