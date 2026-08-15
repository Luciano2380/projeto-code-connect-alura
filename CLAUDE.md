# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# code-connect — Workspace Overview

Este é um monorepo gerenciado com **pnpm workspaces**, contendo duas aplicações principais:
um frontend React e um backend NestJS.

---

## Estrutura do Projeto

```
pnpm-workspace/
├── CLAUDE.md
├── README.md
├── package.json             # Scripts raiz e configuração do workspace
├── pnpm-workspace.yaml      # Declara os pacotes: apps/*
├── pnpm-lock.yaml
├── .npmrc
├── docker-compose.yml       # Postgres local (usado pelo apps/api)
└── apps/
    ├── web/                 # Frontend — React 19 + Vite 8
    └── api/                 # Backend — NestJS 11 + Prisma + PostgreSQL
```

---

## Apps

### `apps/web` — Frontend

| Item | Valor |
|------|-------|
| Framework | React 19 |
| Bundler | Vite 8 |
| Linguagem | TypeScript ~6.0 |
| Linter | oxlint |
| CSS | Tailwind CSS |
| Pacote pnpm | `web` |

**Scripts disponíveis:**

| Script | Descrição |
|--------|-----------|
| `dev` | Inicia o servidor de desenvolvimento com Vite |
| `build` | Compila TypeScript e gera o bundle de produção |
| `lint` | Executa o oxlint |
| `preview` | Pré-visualiza o build de produção |
| `test` | Executa os testes com Vitest |
| `test:watch` | Testes em modo watch |

#### Arquitetura de Componentes — Atomic Design

Todos os componentes do frontend devem seguir a metodologia **Atomic Design**, organizada dentro de `src/components/`:

```
src/
├── components/
│   ├── atoms/        # Elementos básicos: Button, Input, Label, Icon…
│   ├── molecules/    # Composições simples: FormField, Card, SearchBar…
│   ├── organisms/    # Seções complexas: Header, PostList, Sidebar…
│   ├── templates/    # Layouts de página sem dados reais
│   └── pages/        # Instâncias de templates com dados reais
```

**Regras:**
- Um componente só pode importar elementos do **mesmo nível ou de níveis inferiores** (ex: molecule pode usar atoms, nunca outro organism).
- Cada componente deve ter seu próprio arquivo de teste (`.test.tsx` ou `.spec.tsx`) cobrindo seu **uso essencial** (renderização, interação principal, e estados críticos).
- Estilização **exclusivamente com Tailwind CSS** — sem CSS Modules, styled-components ou classes CSS manuais.
- Nenhum componente pode ser entregue sem seu teste correspondente.

**Exemplo de estrutura de um componente:**

```
src/components/atoms/Button/
├── Button.tsx
├── Button.test.tsx
└── index.ts          # Re-exporta o componente
```

**Estrutura atual** (fluxo de login + feed de posts, ver `plans/login-page.md`):

```
src/components/
├── atoms/       Avatar, Button, Checkbox, Divider, Icon, Input, SocialButton, Tag, Textarea
├── molecules/   AuthFooter, CommentForm, CommentItem, FormField, NavItem, PostActions,
│                PostMeta, PostTagList, PostThumbnail, SearchBar, SocialLoginGroup, SortTabs,
│                TagFilterList
├── organisms/   AuthBanner, AuthForm, CodeBlock, CommentSection, PostCard, PostGrid,
│                PostSearchPanel, Sidebar
├── templates/   AppLayout, AuthLayout
└── pages/       CreatePostPage, FeedPage, HomePage, LoginPage, PostDetailsPage, SignupPage
```

Ícones usam a fonte "Material Symbols Outlined" (carregada no `index.html`) via o átomo `Icon`,
em vez de uma lib npm — consistente com "sem CDN de componentes" e fácil de trocar depois.

**Test runner:** Vitest está configurado (`apps/web/vitest.config.ts`, ambiente `jsdom`,
`src/test/setup.ts` com `@testing-library/jest-dom`). Rode com `pnpm --filter web test`
(ou `pnpm --filter web test:watch`). Todo componente novo deve ter seu `.test.tsx` cobrindo
render + interação principal.

---

### `apps/api` — Backend

| Item | Valor |
|------|-------|
| Framework | NestJS 11 |
| Linguagem | TypeScript ^5.7 |
| Testes | Jest 30 |
| Pacote pnpm | `api` |

**Scripts disponíveis:**

| Script | Descrição |
|--------|-----------|
| `start:dev` | Inicia em modo watch (desenvolvimento) |
| `start:debug` | Inicia em modo debug com watch |
| `start:prod` | Executa o build de produção |
| `build` | Compila o projeto com `nest build` |
| `test` | Executa testes unitários com Jest |
| `test:watch` | Testes em modo watch |
| `test:cov` | Testes com cobertura de código |
| `test:e2e` | Testes end-to-end |
| `format` | Formata o código com Prettier |
| `lint` | Executa ESLint com correção automática |
| `prisma:generate` | Gera o Prisma Client |
| `prisma:migrate` | Cria/aplica migrations em desenvolvimento (`prisma migrate dev`) |
| `prisma:deploy` | Aplica migrations em produção (`prisma migrate deploy`) |
| `prisma:studio` | Abre o Prisma Studio |
| `prisma:seed` | Popula o banco com dados mockados (`apps/api/prisma/seed.ts`) |

#### Banco de dados

PostgreSQL 17 via `docker-compose.yml` na raiz (`docker compose up -d`), acessado com **Prisma ORM**
(`apps/api/prisma/schema.prisma`). Modelos atuais: `User` (com `avatarUrl` opcional), `Post`,
`Comment`, `Like` e `Tag` (relação N:N `Post`↔`Tag` via `PostTag`). Fluxo de setup local:

```bash
docker compose up -d          # sobe o Postgres
pnpm --filter api prisma:migrate   # aplica as migrations
pnpm --filter api prisma:seed      # popula usuários, tags e posts mockados
```

Recursos REST implementados sobre esse domínio:

| Recurso | Rotas |
|---------|-------|
| `posts` | `GET /posts` (paginado, com `search` full-text, `tags` e `sort=recent\|popular`), `GET /posts/:id`, `POST /posts` (autenticado) |
| `posts/:id/comments` | `GET` (público), `POST` (autenticado) |
| `posts/:id/likes` | `POST`/`DELETE` (autenticado, idempotentes) |
| `tags` | `GET /tags` |

`GET /posts` e `GET /posts/:id` usam `OptionalJwtAuthGuard` (`src/auth/guards/`): funcionam sem
token, mas populam `likedByMe` quando há um usuário autenticado. Busca full-text usa
`to_tsvector`/`plainto_tsquery` nativos do Postgres (sem preview features do Prisma). Thumbnail de
post é só uma URL opcional — quando ausente, o backend retorna `null` e o placeholder é resolvido
inteiramente no frontend (`PostThumbnail`).

#### Padrões REST

O backend deve ser estritamente aderente aos **princípios REST**:

**Nomenclatura de rotas:**
- Usar **substantivos no plural** para recursos: `/posts`, `/users`, `/comments`
- Nunca usar verbos nas rotas: ❌ `/getPosts`, ✅ `/posts`
- Aninhar sub-recursos quando há relação direta: `/posts/:id/comments`

**Uso correto dos métodos HTTP:**

| Método | Uso | Exemplo |
|--------|-----|---------|
| `GET` | Listar ou buscar recursos | `GET /posts`, `GET /posts/:id` |
| `POST` | Criar novo recurso | `POST /posts` |
| `PUT` | Substituir recurso completo | `PUT /posts/:id` |
| `PATCH` | Atualizar parcialmente | `PATCH /posts/:id` |
| `DELETE` | Remover recurso | `DELETE /posts/:id` |

**Códigos de status HTTP:**

| Situação | Status |
|----------|--------|
| Listagem/busca com sucesso | `200 OK` |
| Criação com sucesso | `201 Created` |
| Atualização com sucesso (sem corpo) | `204 No Content` |
| Recurso não encontrado | `404 Not Found` |
| Dados inválidos | `400 Bad Request` |
| Não autenticado | `401 Unauthorized` |
| Sem permissão | `403 Forbidden` |
| Erro interno | `500 Internal Server Error` |

**Respostas:**
- Sempre retornar JSON com estrutura consistente.
- Erros devem incluir `message` e, opcionalmente, `details`.
- Paginação via query params: `?page=1&limit=20`.
- Filtros via query params: `?status=active&authorId=123`.

---

## Conventional Commits

**Ambos os projetos** (`web` e `api`) adotam o padrão **Conventional Commits** para todas as mensagens de commit.

### Formato

```
<tipo>(<escopo opcional>): <descrição curta>

[corpo opcional]

[rodapé opcional]
```

### Tipos permitidos

| Tipo | Quando usar |
|------|-------------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Apenas documentação |
| `style` | Formatação, sem mudança de lógica |
| `refactor` | Refatoração sem novo feat ou fix |
| `test` | Adição ou correção de testes |
| `chore` | Tarefas de build, CI, dependências |
| `perf` | Melhoria de performance |
| `ci` | Mudanças em arquivos de CI/CD |
| `revert` | Reverte um commit anterior |

### Exemplos

```bash
feat(web): add PostCard atom component with tests
fix(api): return 404 when post not found
docs: update GEMINI.md with REST conventions
test(web): add Button component unit tests
chore(api): upgrade NestJS to 11.1.0
refactor(web): reorganize atoms following atomic design
feat(api): add pagination support to GET /posts
```

### Regras
- A **descrição** deve estar em **inglês**, no imperativo e sem letra maiúscula inicial nem ponto final.
- O **escopo** deve indicar o pacote afetado: `web`, `api`, ou omitido quando ambos.
- **Breaking changes** devem incluir `!` após o tipo/escopo: `feat(api)!: rename endpoint /post to /posts` e um rodapé `BREAKING CHANGE: ...`.

---

## Scripts Raiz

Executados a partir da raiz do workspace com `pnpm <script>`:

| Script | Comando | Descrição |
|--------|---------|-----------|
| `web:dev` | `pnpm --filter web dev` | Dev server do frontend |
| `web:build` | `pnpm --filter web build` | Build do frontend |
| `web:preview` | `pnpm --filter web preview` | Preview do build do frontend |
| `web:lint` | `pnpm --filter web lint` | Lint do frontend |
| `api:dev` | `pnpm --filter api start:dev` | Dev server do backend |
| `api:build` | `pnpm --filter api build` | Build do backend |
| `api:start` | `pnpm --filter api start` | Inicia o backend compilado |
| `api:test` | `pnpm --filter api test` | Testes do backend |
| `dev` | Ambos em paralelo (`--parallel`) | ⚠️ Ver nota abaixo |
| `build` | `pnpm --recursive build` | Build de todos os pacotes |
| `test` | `pnpm --recursive test` | Testes de todos os pacotes |

> **⚠️ Nota sobre `pnpm dev`:** O script paralelo usa `--filter web --filter api dev`,
> porém o pacote `api` não possui um script chamado `dev` — apenas `start:dev`.
> Use `pnpm api:dev` para o backend e `pnpm web:dev` para o frontend separadamente,
> ou ajuste o script `dev` na raiz.

---

## Comandos Rápidos

```bash
# Instalar dependências
pnpm install

# Subir o Postgres local (necessário para o apps/api)
docker compose up -d

# Aplicar migrations e popular o banco com dados mockados
pnpm --filter api prisma:migrate
pnpm --filter api prisma:seed

# Rodar apenas o frontend
pnpm web:dev

# Rodar apenas o backend
pnpm api:dev

# Rodar build completo
pnpm build

# Rodar todos os testes
pnpm test
```

---

## Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| Node.js | — | Runtime |
| pnpm | — | Package manager / Monorepo |
| React | ^19.2.7 | UI do frontend |
| React Router DOM | ^7.18.2 | Roteamento do frontend |
| Vite | ^8.1.1 | Bundler do frontend |
| Tailwind CSS | ^4.3.3 | Estilização do frontend |
| axios | ^1.19.0 | Cliente HTTP do frontend |
| Vitest + Testing Library | — | Testes do frontend |
| TypeScript | ~6.0 (web) / ^5.7 (api) | Tipagem estática |
| NestJS | ^11.0.1 | Framework do backend |
| Prisma | ^6.19.3 | ORM do backend |
| PostgreSQL | 17 (Docker) | Banco de dados |
| Jest | ^30.0.0 | Testes do backend |
| oxlint | ^1.71.0 | Linter do frontend |
| ESLint + Prettier | ^9.18.0 / ^3.4.2 | Linting e formatação do backend |
