import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

const USERS = [
  {
    name: 'Julio Andrade',
    email: 'julio@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
  },
  {
    name: 'Marcia Fontes',
    email: 'marcia@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=32',
  },
  {
    name: 'Gabriel Luz',
    email: 'gabriel.luz@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=51',
  },
  {
    name: 'Marcela Lins',
    email: 'marcela.lins@example.com',
    avatarUrl: null,
  },
  {
    name: 'Ana Beatriz',
    email: 'ana.beatriz@example.com',
    avatarUrl: 'https://i.pravatar.cc/150?img=47',
  },
];

const TAG_NAMES = [
  'Front-end',
  'Back-end',
  'Mobile',
  'DevOps',
  'IA',
  'Dados',
  'UX/UI',
  'Segurança',
];

const POSTS = [
  {
    title: 'React zero to hero',
    description:
      'Um projeto que percorre desde o básico até hooks avançados em React, com exemplos práticos de composição de componentes.',
    thumbnailUrl: 'https://picsum.photos/seed/react-zero-to-hero/800/450',
    code: `const pluckDeep = key => obj => key.split('.').reduce((accum, key) => accum[key], obj)

const compose = (...fns) => res => fns.reduce((accum, next) => next(accum), res)`,
    tags: ['Front-end', 'UX/UI'],
    daysAgo: 1,
  },
  {
    title: 'API de pagamentos com NestJS',
    description:
      'Backend completo de processamento de pagamentos, com filas, idempotência e testes de integração com Prisma.',
    thumbnailUrl: null,
    code: `@Injectable()
export class PaymentsService {
  async charge(amount: number) {
    return this.gateway.charge({ amount, currency: 'BRL' })
  }
}`,
    tags: ['Back-end', 'DevOps'],
    daysAgo: 3,
  },
  {
    title: 'App de hábitos em React Native',
    description:
      'Aplicativo mobile para acompanhamento de hábitos diários, com notificações locais e sincronização offline-first.',
    thumbnailUrl: 'https://picsum.photos/seed/habit-tracker/800/450',
    code: null,
    tags: ['Mobile', 'UX/UI'],
    daysAgo: 5,
  },
  {
    title: 'Pipeline de CI/CD com GitHub Actions',
    description:
      'Configuração de pipeline completo: lint, testes, build de imagem Docker e deploy automatizado em cada merge na main.',
    thumbnailUrl: 'https://picsum.photos/seed/cicd-pipeline/800/450',
    code: `jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pnpm install --frozen-lockfile
      - run: pnpm test`,
    tags: ['DevOps'],
    daysAgo: 2,
  },
  {
    title: 'Classificador de imagens com PyTorch',
    description:
      'Rede neural convolucional treinada para classificar espécies de plantas a partir de fotos, com relatório de acurácia.',
    thumbnailUrl: null,
    code: null,
    tags: ['IA', 'Dados'],
    daysAgo: 10,
  },
  {
    title: 'Dashboard de métricas em tempo real',
    description:
      'Painel de observabilidade construído com WebSockets e gráficos reativos, consumindo eventos de um broker Kafka.',
    thumbnailUrl: 'https://picsum.photos/seed/realtime-dashboard/800/450',
    code: `const socket = new WebSocket('wss://metrics.example.com')
socket.onmessage = (event) => updateChart(JSON.parse(event.data))`,
    tags: ['Front-end', 'Dados'],
    daysAgo: 7,
  },
  {
    title: 'Design system CodeConnect',
    description:
      'Biblioteca de componentes reutilizáveis com tokens de cor, tipografia e espaçamento documentados no Figma e no Storybook.',
    thumbnailUrl: 'https://picsum.photos/seed/design-system/800/450',
    code: null,
    tags: ['UX/UI', 'Front-end'],
    daysAgo: 0,
  },
  {
    title: 'Autenticação com OAuth2 e PKCE',
    description:
      'Implementação de login social seguro para SPAs, cobrindo o fluxo Authorization Code com PKCE e refresh token rotation.',
    thumbnailUrl: null,
    code: `const codeVerifier = generateRandomString(128)
const codeChallenge = base64UrlEncode(await sha256(codeVerifier))`,
    tags: ['Segurança', 'Back-end'],
    daysAgo: 14,
  },
  {
    title: 'Scanner de vulnerabilidades em containers',
    description:
      'Ferramenta de linha de comando que varre imagens Docker em busca de dependências desatualizadas e CVEs conhecidas.',
    thumbnailUrl: 'https://picsum.photos/seed/vuln-scanner/800/450',
    code: null,
    tags: ['Segurança', 'DevOps'],
    daysAgo: 20,
  },
  {
    title: 'App de finanças pessoais',
    description:
      'Aplicativo para controle de gastos com categorização automática via IA e exportação de relatórios em PDF.',
    thumbnailUrl: 'https://picsum.photos/seed/personal-finance/800/450',
    code: null,
    tags: ['Mobile', 'IA'],
    daysAgo: 4,
  },
  {
    title: 'Migração de monólito para microsserviços',
    description:
      'Estudo de caso sobre a extração incremental de módulos de um monólito Rails para serviços independentes em Go.',
    thumbnailUrl: null,
    code: `func main() {
	router := gin.Default()
	router.GET("/health", healthCheckHandler)
	router.Run(":8080")
}`,
    tags: ['Back-end', 'DevOps'],
    daysAgo: 25,
  },
  {
    title: 'Editor de código colaborativo',
    description:
      'Editor em tempo real com cursores compartilhados e resolução de conflitos via CRDT, inspirado no VS Code Live Share.',
    thumbnailUrl: 'https://picsum.photos/seed/collab-editor/800/450',
    code: `const doc = new Y.Doc()
const provider = new WebrtcProvider('room-name', doc)`,
    tags: ['Front-end', 'Dados'],
    daysAgo: 6,
  },
  {
    title: 'API GraphQL de catálogo de produtos',
    description:
      'Camada de consulta unificada para múltiplos serviços de e-commerce, com cache em Redis e resolução de N+1 via DataLoader.',
    thumbnailUrl: null,
    code: null,
    tags: ['Back-end'],
    daysAgo: 12,
  },
];

const COMMENTS = [
  'Achei muito bom seu código, parabéns!',
  'Quanto tempo você levou para finalizar esse projeto?',
  'Espero chegar um dia nesse nível! Muito bom!',
  'Isso me ajudou muito, obrigado por compartilhar.',
  'Você tem o repositório no GitHub?',
];

async function main() {
  console.log('Seed: limpando dados existentes...');
  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.postTag.deleteMany();
  await prisma.post.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seed: criando usuários...');
  const password = await bcrypt.hash('senha123', SALT_ROUNDS);
  const users = await Promise.all(
    USERS.map((user) =>
      prisma.user.create({
        data: { ...user, password },
      }),
    ),
  );

  console.log('Seed: criando tags...');
  const tags = await Promise.all(
    TAG_NAMES.map((name) => prisma.tag.create({ data: { name } })),
  );
  const tagIdByName = new Map(tags.map((tag) => [tag.name, tag.id]));

  console.log('Seed: criando posts...');
  const posts = await Promise.all(
    POSTS.map((post, index) => {
      const author = users[index % users.length];
      const createdAt = new Date(Date.now() - post.daysAgo * 24 * 60 * 60 * 1000);
      return prisma.post.create({
        data: {
          title: post.title,
          description: post.description,
          code: post.code,
          thumbnailUrl: post.thumbnailUrl,
          authorId: author.id,
          createdAt,
          updatedAt: createdAt,
          tags: {
            create: post.tags.map((tagName) => ({ tagId: tagIdByName.get(tagName)! })),
          },
        },
      });
    }),
  );

  console.log('Seed: criando curtidas e comentários...');
  for (const [index, post] of posts.entries()) {
    const likers = users.filter((_, userIndex) => (userIndex + index) % 2 === 0);
    await prisma.like.createMany({
      data: likers.map((user) => ({ postId: post.id, userId: user.id })),
      skipDuplicates: true,
    });

    const commentsCount = index % 4;
    for (let i = 0; i < commentsCount; i++) {
      const commenter = users[(index + i + 1) % users.length];
      await prisma.comment.create({
        data: {
          postId: post.id,
          authorId: commenter.id,
          content: COMMENTS[(index + i) % COMMENTS.length],
        },
      });
    }
  }

  console.log(
    `Seed concluído: ${users.length} usuários, ${tags.length} tags, ${posts.length} posts.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
