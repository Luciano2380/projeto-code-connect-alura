# Página de Login — Code Connect

Implementação da página de login do Code Connect seguindo **Atomic Design** com Tailwind CSS,
já preparada para reuso no futuro fluxo de **Cadastro** (mesmo layout base, banner e formulário diferentes).

---

## Layout Analisado

O design (imagem em anexo) possui dois painéis lado a lado:

| Painel | Descrição |
|--------|-----------|
| **Esquerdo** | Banner de imagem (`banner-login.png`) com a logo `Code Connect` sobreposta no rodapé |
| **Direito** | Formulário de login com ícone decorativo (`login.png`), título, subtítulo, campos, checkbox, botão primário, divisor, login social e link de cadastro |

---

## Estrutura de Componentes (Atomic Design)

```
src/
├── components/
│   ├── atoms/
│   │   ├── Button/             # Botão primário genérico (variante: solid, social)
│   │   ├── Input/              # Campo de texto (label + input + variante password)
│   │   ├── Checkbox/           # Checkbox "Lembrar-me"
│   │   ├── Divider/            # Linha "ou entre com outras contas"
│   │   └── SocialButton/       # Botão de rede social (Github / Gmail)
│   │
│   ├── molecules/
│   │   ├── FormField/          # Label + Input encapsulados
│   │   ├── SocialLoginGroup/   # Conjunto de SocialButtons (Github + Gmail)
│   │   └── AuthFooter/         # "Ainda não tem conta? Crie seu cadastro!"
│   │
│   ├── organisms/
│   │   ├── AuthBanner/         # Painel esquerdo: imagem + logo sobreposta
│   │   └── AuthForm/           # Painel direito: formulário completo (composable via props)
│   │
│   ├── templates/
│   │   └── AuthLayout/         # Layout de duas colunas (banner + formulário)
│   │
│   └── pages/
│       └── LoginPage/          # Instância concreta com dados de login
```

> **Reuso planejado para Cadastro:** `AuthLayout`, `AuthBanner` e `AuthForm` aceitarão
> props de configuração (`bannerSrc`, `fields`, `title`, `subtitle`) para que a página
> de cadastro possa ser composta sem duplicação de lógica.

---

## Proposed Changes

### Configuração Global

#### [MODIFY] index.html
- Adicionar import da fonte **Inter** via Google Fonts
- Atualizar `<title>` para "Code Connect — Login"
- Adicionar `<meta name="description">`

#### [MODIFY] index.css
- Redefinir `#root` para `min-h-screen` sem max-width fixo (o layout é full-width no nível da page)
- Adicionar tokens de cor do design system (variáveis CSS mapeadas ao Tailwind)

#### [MODIFY] App.tsx
- Substituir conteúdo de boilerplate pela renderização de `<LoginPage />`

---

### Atoms

#### [NEW] `src/components/atoms/Button/Button.tsx`
Props: `variant: 'primary' | 'social'`, `children`, `onClick`, `type`, `className`
- `primary`: verde (#81FE88) + texto escuro, hover com brilho, ícone `arrow_forward.svg`
- Inclui testes: `Button.test.tsx`

#### [NEW] `src/components/atoms/Input/Input.tsx`
Props: `id`, `type`, `placeholder`, `value`, `onChange`
- Estilo: fundo cinza escuro, borda sutil, texto branco, focus com borda verde
- Inclui testes: `Input.test.tsx`

#### [NEW] `src/components/atoms/Checkbox/Checkbox.tsx`
Props: `id`, `label`, `checked`, `onChange`
- Inclui testes: `Checkbox.test.tsx`

#### [NEW] `src/components/atoms/Divider/Divider.tsx`
Props: `text` (default: "ou entre com outras contas")
- Linha horizontal + texto central
- Inclui testes: `Divider.test.tsx`

#### [NEW] `src/components/atoms/SocialButton/SocialButton.tsx`
Props: `icon`, `label`, `onClick`
- Círculo escuro com ícone + label abaixo
- Inclui testes: `SocialButton.test.tsx`

---

### Molecules

#### [NEW] `src/components/molecules/FormField/FormField.tsx`
Composição: `<label>` + `<Input>` com `id` linkado
- Props: `label`, `inputProps`
- Inclui testes: `FormField.test.tsx`

#### [NEW] `src/components/molecules/SocialLoginGroup/SocialLoginGroup.tsx`
Composição: dois `<SocialButton>` (Github + Gmail)
- Inclui testes: `SocialLoginGroup.test.tsx`

#### [NEW] `src/components/molecules/AuthFooter/AuthFooter.tsx`
Texto "Ainda não tem conta?" + link "Crie seu cadastro!" + ícone `assignment.svg`
- Props: `message`, `linkText`, `linkHref`
- Inclui testes: `AuthFooter.test.tsx`

---

### Organisms

#### [NEW] `src/components/organisms/AuthBanner/AuthBanner.tsx`
Props: `bannerSrc: string`, `logoSrc?: string`
- Painel esquerdo: imagem `object-cover` + logo no canto inferior
- Inclui testes: `AuthBanner.test.tsx`

#### [NEW] `src/components/organisms/AuthForm/AuthForm.tsx`
Props: `title`, `subtitle`, `icon?`, `fields`, `onSubmit`, `footerProps`
- Orquestra: `FormField[]`, `Checkbox`, `Button`, `Divider`, `SocialLoginGroup`, `AuthFooter`
- Projetado para ser **reutilizado** no Cadastro via diferentes `fields`
- Inclui testes: `AuthForm.test.tsx`

---

### Templates

#### [NEW] `src/components/templates/AuthLayout/AuthLayout.tsx`
Props: `banner: ReactNode`, `form: ReactNode`
- Grid de duas colunas: `w-[45%]` (banner) + `w-[55%]` (form) em desktop
- Card arredondado com fundo escuro (estilo da imagem de referência)
- Inclui testes: `AuthLayout.test.tsx`

---

### Pages

#### [NEW] `src/components/pages/LoginPage/LoginPage.tsx`
- Instância final: passa `banner-login.png` para `AuthBanner`, campos de login para `AuthForm`
- Campos: Email/usuário + Senha + Checkbox "Lembrar-me" + link "Esqueci a senha"
- Inclui testes: `LoginPage.test.tsx`

---

## Design System / Paleta

| Token | Valor | Uso |
|-------|-------|-----|
| Background página | `#0D1B2A` / gradiente escuro | Fundo geral |
| Card background | `#132E35` | Container do card |
| Input background | `#1E3A44` | Campos |
| Accent / CTA | `#81FE88` | Botão primário, link cadastro |
| Texto principal | `#FFFFFF` | Títulos |
| Texto secundário | `#9CA3AF` | Subtítulos, labels |
| Borda | `#2D4A54` | Inputs, divisor |

---

## Verificação

### Build / Lint
```bash
pnpm web:build
pnpm web:lint
```

### Dev Server
```bash
pnpm web:dev
# Acessar http://localhost:5173 e verificar o layout da página de login
```

### Checklist Visual
- [ ] Banner ocupa ~45% da largura com imagem cobrindo todo o painel
- [ ] Logo "code connect" visível sobre o banner
- [ ] Formulário à direita com fundo escuro
- [ ] Ícone `login.png` ao lado do título "Login"
- [ ] Campos Email e Senha estilizados
- [ ] Checkbox "Lembrar-me" + link "Esqueci a senha" na mesma linha
- [ ] Botão verde "Login →" com hover effect
- [ ] Divisor "ou entre com outras contas"
- [ ] Ícones Github e Gmail clicáveis
- [ ] Footer com link de cadastro + ícone `assignment.svg`

---

## Open Questions

> [!IMPORTANT]
> **Roteamento:** O projeto ainda não tem react-router-dom instalado. A `LoginPage` será renderizada
> diretamente no `App.tsx` por ora. Quando implementarmos a página de Cadastro, podemos adicionar
> roteamento. Isso está alinhado com sua estratégia?

> [!NOTE]
> **Testes:** O projeto não tem Vitest/Testing Library configurado ainda (apenas oxlint como linter
> e sem configuração de test runner no `apps/web`). Os arquivos `.test.tsx` serão criados com
> estrutura pronta, mas precisaremos instalar `vitest` + `@testing-library/react` para executá-los.
> Deseja que eu já configure isso neste PR ou fica para depois?

> [!NOTE]
> **Tailwind Config:** O projeto usa Tailwind CSS conforme o GEMINI.md, mas não há `tailwind.config`
> visível na estrutura. Vou verificar se já está configurado via Vite plugin antes de executar.
