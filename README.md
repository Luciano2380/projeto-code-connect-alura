# Code Connect

Monorepo de uma plataforma de conexão entre desenvolvedores para compartilhar projetos e trechos
de código. Traz autenticação (login e cadastro) e um feed de posts com busca, curtidas e
comentários, construído seguindo a metodologia **Atomic Design** no frontend e princípios **REST**
no backend.

Gerenciado como **pnpm workspace**, contendo:

- **`apps/web`** — Frontend React: autenticação (Login/Cadastro) e o feed de posts (listagem com
  busca/filtro por tags, detalhes de post com comentários, criação de post).
- **`apps/api`** — Backend NestJS responsável pela API REST, com PostgreSQL via Prisma ORM.

---

## Funcionalidades

- **Autenticação**: cadastro e login com JWT.
- **Feed de posts** (`/posts`): público para visitantes, com busca full-text e filtro por tags
  resolvidos no backend, e alternância entre ordenação "Recentes"/"Populares".
- **Detalhes de post** (`/posts/:id`): post completo, bloco de código (quando houver) e comentários.
- **Criar post** (`/posts/novo`, requer login): título, descrição, código opcional, URL de
  thumbnail opcional (sem upload de arquivo) e tags.
- **Curtir e comentar**: exclusivo para usuários logados — ações de um visitante deslogado
  redirecionam para o login.
- **Menu lateral**: alterna entre "Entrar" e "Sair" de acordo com a sessão atual.

## Tecnologias

### Frontend (`apps/web`)

| Tecnologia | Versão | Uso |
|---|---|---|
| React | ^19.2.7 | UI |
| React Router DOM | ^7.18.2 | Roteamento (`/login`, `/cadastro`, `/posts`, `/posts/:id`, `/posts/novo`) |
| Vite | ^8.1.1 | Bundler / dev server |
| TypeScript | ~6.0 | Tipagem estática |
| Tailwind CSS | ^4.3.3 | Estilização |
| axios | ^1.19.0 | Cliente HTTP |
| Vitest + Testing Library | — | Testes unitários de componentes |
| oxlint | ^1.71.0 | Linter |

### Backend (`apps/api`)

| Tecnologia | Versão | Uso |
|---|---|---|
| NestJS | ^11.0.1 | Framework HTTP |
| Prisma | ^6.19.3 | ORM |
| PostgreSQL | 17 (via Docker) | Banco de dados |
| TypeScript | ^5.7 | Tipagem estática |
| Jest | ^30.0.0 | Testes unitários e e2e |
| ESLint + Prettier | ^9.18.0 / ^3.4.2 | Linting e formatação |

### Ferramentas do monorepo

- **pnpm** (workspaces) — gerenciador de pacotes e orquestração dos apps.
- **Node.js** — runtime.
- **Docker Compose** — sobe o PostgreSQL local usado pelo `apps/api`.

---

## Instalação

Pré-requisitos: [Node.js](https://nodejs.org/), [pnpm](https://pnpm.io/) e [Docker](https://www.docker.com/) instalados.

```bash
# Clonar o repositório
git clone <url-do-repositorio>
cd pnpm-workspace

# Instalar as dependências de todos os pacotes do workspace
pnpm install

# Copiar os arquivos de variáveis de ambiente de exemplo
cp .env.example .env
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# Subir o PostgreSQL local
docker compose up -d

# Aplicar as migrations e popular o banco com dados mockados (usuários, tags e posts)
pnpm --filter api prisma:migrate
pnpm --filter api prisma:seed
```

## Execução

```bash
# Rodar apenas o frontend (http://localhost:5173)
pnpm web:dev

# Rodar apenas o backend (http://localhost:3000, docs em /api/docs)
pnpm api:dev

# Build de produção de todos os pacotes
pnpm build

# Rodar todos os testes (unitários do web e do api)
pnpm test

# Rodar os testes e2e do backend
pnpm --filter api test:e2e
```

> ⚠️ O script `pnpm dev` (ambos em paralelo) está quebrado, pois o pacote `api` não possui um script `dev` (apenas `start:dev`). Até que isso seja corrigido na raiz, rode `pnpm web:dev` e `pnpm api:dev` em terminais separados.

Outros scripts disponíveis: `web:build`, `web:preview`, `web:lint`, `api:build`, `api:start`, `api:test`. Veja a lista completa em [CLAUDE.md](./CLAUDE.md).

---

## Como contribuir

1. Crie uma branch a partir da `master`.
2. Siga os padrões do projeto:
   - **Frontend**: componentes organizados em Atomic Design (`atoms` → `molecules` → `organisms` → `templates` → `pages`), estilização exclusivamente com Tailwind CSS, e um arquivo de teste (`.test.tsx`) para cada componente novo.
   - **Backend**: rotas REST com substantivos no plural, sem verbos, e códigos de status HTTP corretos.
3. Escreva commits seguindo **[Conventional Commits](https://www.conventionalcommits.org/)**, com a descrição em inglês:
   ```
   feat(web): add PostCard atom component with tests
   fix(api): return 404 when post not found
   ```
4. Rode lint e testes antes de abrir o PR (`pnpm web:lint`, `pnpm --filter web test`, `pnpm api:test`, `pnpm --filter api test:e2e`).
5. Abra um Pull Request descrevendo a motivação e o que foi alterado.

Detalhes completos de convenções (estrutura de componentes, padrões REST, tipos de commit permitidos) estão em [CLAUDE.md](./CLAUDE.md).

---

## Prompt para iniciar o projeto com uma LLM

Use o prompt abaixo em uma LLM (ex.: Claude, ChatGPT) para dar contexto completo do zero e começar a trabalhar neste repositório:

```
Você vai me ajudar a desenvolver o "Code Connect", um monorepo pnpm com duas aplicações:

- apps/web: frontend React 19 + Vite + TypeScript, estilizado exclusivamente com Tailwind CSS,
  com os componentes organizados por Atomic Design (atoms/molecules/organisms/templates/pages
  dentro de src/components). Todo componente novo precisa vir com seu próprio arquivo de teste
  (.test.tsx) cobrindo renderização, interação principal e estados críticos. Um componente só
  pode importar elementos do mesmo nível ou de níveis inferiores (ex.: molecule pode usar atoms,
  nunca outro organism).

- apps/api: backend NestJS + TypeScript + Jest, com PostgreSQL via Prisma ORM, estritamente
  aderente a princípios REST: rotas com substantivos no plural (/posts, não /getPosts), uso
  correto dos verbos HTTP (GET/POST/PUT/PATCH/DELETE), códigos de status apropriados
  (200/201/204/400/401/403/404/500), respostas sempre em JSON consistente, paginação e filtros
  via query params.

Ambos os projetos seguem Conventional Commits, com a descrição do commit em inglês, no
imperativo, sem letra maiúscula inicial nem ponto final, e escopo indicando o pacote
afetado (web, api, ou omitido quando ambos). Exemplo: "feat(web): add PostCard atom component
with tests".

Antes de propor código novo, procure por funções, componentes e padrões já existentes no
repositório para reaproveitar em vez de duplicar. Leia o arquivo CLAUDE.md na raiz do repo
para todas as convenções detalhadas antes de começar.

Minha primeira tarefa é: [descreva aqui a funcionalidade, tela ou correção que você quer implementar]
```

---

## Licença

Este projeto não possui uma licença definida no momento — todos os direitos reservados por padrão. Caso o time deseje distribuir o código publicamente, uma licença (ex.: MIT) deve ser escolhida e adicionada em um arquivo `LICENSE` na raiz do repositório.
