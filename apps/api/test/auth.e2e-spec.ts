import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { PrismaService } from './../src/prisma/prisma.service';

interface AuthResponseBody {
  access_token: string;
}

interface UserResponseBody {
  email: string;
}

describe('Auth (e2e)', () => {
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

    await request(app.getHttpServer()).post('/users').send(newUser).expect(201);
  });

  afterEach(async () => {
    await app.close();
  });

  describe('POST /auth/login', () => {
    it('returns an access_token for valid credentials', async () => {
      const response = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: newUser.email, password: newUser.password })
        .expect(200);

      const { access_token } = response.body as AuthResponseBody;
      expect(typeof access_token).toBe('string');
      expect(access_token.length).toBeGreaterThan(0);
    });

    it('returns 401 for a wrong password', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: newUser.email, password: 'wrong-password' })
        .expect(401);
    });

    it('returns 401 for a non-existent e-mail', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'missing@example.com', password: newUser.password })
        .expect(401);
    });

    it('allows the returned token to access GET /users/me', async () => {
      const loginResponse = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: newUser.email, password: newUser.password })
        .expect(200);

      const { access_token } = loginResponse.body as AuthResponseBody;

      const meResponse = await request(app.getHttpServer())
        .get('/users/me')
        .set('Authorization', `Bearer ${access_token}`)
        .expect(200);

      const meBody = meResponse.body as UserResponseBody;
      expect(meBody.email).toBe(newUser.email);
    });
  });
});
