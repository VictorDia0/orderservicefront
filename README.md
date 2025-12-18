# MapOS - Sistema de Gestão de Ordens de Serviço

<div align="center">

![MapOS Logo](https://img.shields.io/badge/MapOS-Professional-blue?style=for-the-badge&logo=react&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Uma plataforma completa para gestão de ordens de serviço com foco em produtividade e experiência do usuário**

[![Demo](https://img.shields.io/badge/🚀-Live_Demo-8A2BE2?style=for-the-badge)](https://mapos-demo.vercel.app)
[![Documentação](https://img.shields.io/badge/📚-Documentação-008080?style=for-the-badge)](#documentação)
[![Instalação](https://img.shields.io/badge/⚡-Começar_Agora-00BFFF?style=for-the-badge)](#-instalação-rápida)

</div>

## 📋 Sumário

- [🌟 Visão Geral](#-visão-geral)
- [✨ Funcionalidades](#-funcionalidades)
- [🎯 Público-Alvo](#-público-alvo)
- [🚀 Tecnologias](#-tecnologias)
- [📦 Instalação Rápida](#-instalação-rápida)
- [🏗️ Estrutura do Projeto](#️-estrutura-do-projeto)
- [🎨 Design System](#-design-system)
- [🔐 Autenticação](#-autenticação)
- [📱 Responsividade](#-responsividade)
- [🧪 Testes](#-testes)
- [📈 Performance](#-performance)
- [🤝 Contribuição](#-contribuição)
- [📄 Licença](#-licença)

## 🌟 Visão Geral

O **MapOS** é uma solução moderna e completa para gestão de ordens de serviço, desenvolvida para simplificar processos, aumentar a produtividade e melhorar a experiência do cliente. A plataforma oferece uma interface intuitiva que permite criar, gerenciar e acompanhar ordens de serviço de forma eficiente.

### 🎯 Objetivos Principais

- **Automatizar processos** manuais e repetitivos
- **Aumentar a produtividade** em até 40%
- **Melhorar a transparência** nas operações
- **Otimizar a comunicação** com clientes
- **Fornecer insights** através de relatórios detalhados

## ✨ Funcionalidades

### 🏢 Gestão Completa
- **Criação Intuitiva** de ordens de serviço
- **Histórico Completo** de serviços realizados
- **Notificações Automáticas** para clientes
- **Sistema de Avaliação** e feedback

### 🔧 Recursos Técnicos
- **Dashboard Interativo** com métricas em tempo real
- **Relatórios Personalizáveis** com gráficos e análises
- **Integrações API** com sistemas externos
- **Backup Automático** e seguro

### 👥 Gestão de Usuários
- **Múltiplos Planos** (Free, Basic, Medium, Pro)
- **Gestão de Equipe** com diferentes níveis de acesso
- **Portal do Cliente** para acompanhamento
- **Suporte Multiplataforma**

### 📱 Experiência Moderna
- **Design Responsivo** para todos dispositivos
- **PWA (Progressive Web App)**
- **Modo Offline** para visualização
- **Interface Dark/Light**

## 🎯 Público-Alvo

O MapOS foi desenvolvido para atender diferentes segmentos:

| Segmento | Casos de Uso | Benefícios |
|----------|-------------|------------|
| **Prestadores de Serviços** | Eletricistas, Encanadores, Técnicos | Gestão simplificada de chamados |
| **Pequenas Empresas** | Lojas, Oficinas, Consultórios | Organização e profissionalização |
| **Empresas de Manutenção** | Empresas de Facilities, Manutenção Predial | Controle de múltiplos técnicos |
| **Profissionais Autônomos** | Freelancers, Consultores | Aumento de credibilidade |

## 🚀 Tecnologias

### Frontend
- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática para maior confiabilidade
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes UI acessíveis e personalizáveis
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de esquemas TypeScript

### Backend (Recomendado)
- **Node.js** com **Express** ou **Next.js API Routes**
- **Prisma** - ORM para banco de dados
- **PostgreSQL** / **MySQL** - Banco de dados relacional
- **JWT** - Autenticação por tokens
- **Zod** - Validação de dados

### Ferramentas de Desenvolvimento
- **ESLint** - Linter para código limpo
- **Prettier** - Formatação de código consistente
- **Husky** - Git hooks
- **Commitlint** - Convenção de commits

## 📦 Instalação Rápida

### Pré-requisitos
- Node.js 18+ 
- npm, yarn ou pnpm
- Git

### Passo a Passo

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/mapos.git
cd mapos

# 2. Instalar dependências
npm install
# ou
yarn install
# ou
pnpm install

# 3. Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com suas configurações

# 4. Inicializar shadcn/ui
npx shadcn-ui@latest init

# 5. Iniciar o servidor de desenvolvimento
npm run dev
# ou
yarn dev
# ou
pnpm dev

# 6. Acessar a aplicação
# Abra http://localhost:3000 no navegador
```

### Scripts Disponíveis

```json
{
  "dev": "next dev",           // Inicia servidor de desenvolvimento
  "build": "next build",       // Gera build de produção
  "start": "next start",       // Inicia servidor de produção
  "lint": "next lint",         // Executa ESLint
  "format": "prettier --write .", // Formata código
  "ui:add": "npx shadcn-ui@latest add" // Adiciona componentes
}
```

## 🏗️ Estrutura do Projeto

```
mapos/
├── 📁 app/                    # App Router do Next.js
│   ├── 📁 (auth)/            # Rotas de autenticação (grupo)
│   │   ├── login/           # Página de login
│   │   └── register/        # Página de registro
│   ├── 📁 dashboard/        # Área logada
│   ├── layout.tsx          # Layout principal
│   └── page.tsx            # Página inicial (landing)
│
├── 📁 components/           # Componentes React
│   ├── 📁 ui/              # Componentes shadcn/ui
│   ├── 📁 layout/          # Componentes de layout
│   ├── 📁 forms/           # Formulários reutilizáveis
│   └── footer.tsx          # Componente do footer
│
├── 📁 lib/                 # Utilitários e configurações
│   ├── utils.ts           # Funções utilitárias
│   ├── constants.ts       # Constantes do projeto
│   └── validations.ts     # Validações de formulário
│
├── 📁 hooks/              # Custom hooks
│   ├── use-auth.ts       # Hook de autenticação
│   └── use-theme.ts      # Hook de tema
│
├── 📁 public/             # Arquivos estáticos
│   ├── images/           # Imagens do projeto
│   └── favicon.ico       # Ícone do site
│
├── 📁 styles/             # Estilos globais
│   └── globals.css       # Estilos globais
│
├── .env.example          # Exemplo de variáveis de ambiente
├── .eslintrc.json       # Configuração ESLint
├── .prettierrc          # Configuração Prettier
├── components.json      # Configuração shadcn/ui
├── next.config.js       # Configuração Next.js
├── package.json         # Dependências do projeto
└── tsconfig.json        # Configuração TypeScript
```

## 🎨 Design System

### Cores Primárias
```css
/* Gradiente Principal */
--primary: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%);

/* Cores Base */
--sky-50: #f0f9ff;
--sky-500: #0ea5e9;
--blue-600: #2563eb;
--blue-800: #1e40af;

/* Neutras */
--gray-900: #111827;
--gray-600: #4b5563;
--gray-300: #d1d5db;
```

### Tipografia
```css
/* Fontes */
font-family: 'Inter', system-ui, -apple-system, sans-serif;

/* Escala de Tipos */
h1: 3rem (48px) - Bold
h2: 2.25rem (36px) - Semibold
h3: 1.5rem (24px) - Semibold
body: 1rem (16px) - Regular
```

### Componentes

#### Botões
```tsx
<Button variant="default">Primário</Button>
<Button variant="outline">Secundário</Button>
<Button variant="ghost">Terceiro</Button>
<Button variant="link">Link</Button>
```

#### Cards
```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>Conteúdo</CardContent>
</Card>
```

#### Formulários
```tsx
<Form>
  <FormField>
    <FormLabel>E-mail</FormLabel>
    <FormControl>
      <Input type="email" />
    </FormControl>
    <FormMessage />
  </FormField>
</Form>
```

## 🔐 Autenticação

### Fluxo de Autenticação
1. **Registro**: Validação em 3 passos
2. **Login**: Credenciais ou redes sociais
3. **Verificação**: Código por e-mail
4. **Recuperação**: Redefinição de senha

### Segurança
- **JWT Tokens** com expiração
- **Refresh Tokens** automáticos
- **Criptografia** de senhas (bcrypt)
- **Rate Limiting** para prevenção de ataques
- **HTTPS obrigatório** em produção

### Implementação Backend

```typescript
// Exemplo de modelo de usuário (baseado na migration)
interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'USER' | 'ADMIN';
  plan: 'FREE' | 'BASIC' | 'MEDIUM' | 'PRO';
  account_status: 'PENDING' | 'ACTIVE' | 'SUSPENDED';
  verification_code?: string;
  is_verified: boolean;
  terms: boolean;
}
```

## 📱 Responsividade

O MapOS é totalmente responsivo seguindo a abordagem **mobile-first**:

### Breakpoints
```css
sm: 640px  /* Mobile */
md: 768px  /* Tablet */
lg: 1024px /* Desktop pequeno */
xl: 1280px /* Desktop */
2xl: 1536px /* Desktop grande */
```

### Componentes Responsivos
- **Grids flexíveis** com `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- **Textos adaptáveis** com `text-sm md:text-base lg:text-lg`
- **Imagens responsivas** com `next/image`
- **Navegação condicional** para mobile/desktop

## 🧪 Testes

### Tipos de Testes
```bash
# Testes Unitários
npm run test:unit

# Testes de Integração
npm run test:integration

# Testes E2E
npm run test:e2e

# Cobertura de Testes
npm run test:coverage
```

### Configuração de Testes
```typescript
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};
```

## 📈 Performance

### Otimizações Implementadas

1. **Imagens Otimizadas**
   ```tsx
   <Image
     src="/logo.png"
     alt="Logo"
     width={100}
     height={100}
     priority // Para imagens acima da dobra
   />
   ```

2. **Lazy Loading**
   ```tsx
   import dynamic from 'next/dynamic';
   const HeavyComponent = dynamic(() => import('./HeavyComponent'));
   ```

3. **Code Splitting Automático**
   - Roteamento baseado em páginas
   - Componentes carregados sob demanda

4. **Caching Estratégico**
   ```javascript
   // next.config.js
   module.exports = {
     headers: async () => [
       {
         source: '/_next/static/:path*',
         headers: [
           { key: 'Cache-Control', value: 'public, max-age=31536000' },
         ],
       },
     ],
   };
   ```

### Métricas Alvo
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **SEO Score**: 95+ no Lighthouse

## 🤝 Contribuição

### Como Contribuir

1. **Fork** o projeto
2. **Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/nova-funcionalidade
   ```
3. **Commit** suas mudanças
   ```bash
   git commit -m 'feat: adiciona nova funcionalidade'
   ```
4. **Push** para a branch
   ```bash
   git push origin feature/nova-funcionalidade
   ```
5. **Abra um Pull Request**

### Convenções de Código

- **Commits**: Seguir [Conventional Commits](https://www.conventionalcommits.org/)
- **Código**: Seguir regras do ESLint/Prettier
- **Documentação**: Atualizar README e comentários
- **Testes**: Adicionar testes para novas funcionalidades

### Padrões de Branch
- `main` - Produção
- `develop` - Desenvolvimento
- `feature/*` - Novas funcionalidades
- `fix/*` - Correções de bugs
- `docs/*` - Documentação

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

<div align="center">

### 🚀 Pronto para Começar?

[![Deploy na Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/mapos)
[![Documentação API](https://img.shields.io/badge/API_Docs-FF6B6B?style=for-the-badge)](https://docs.mapos.com)
[![Suporte](https://img.shields.io/badge/💬-Suporte-4CAF50?style=for-the-badge)](https://github.com/seu-usuario/mapos/issues)

**Feito por Victor Dias Pereira**

</div>

## 📞 Suporte

### Canais de Suporte
- **Issues do GitHub**: [Reportar Bugs](https://github.com/seu-usuario/mapos/issues)
- **Documentação**: [Guia Completo](https://docs.mapos.com)
- **E-mail**: suporte@mapos.com
- **Discord**: [Comunidade](https://discord.gg/mapos)

### Roadmap
- [ ] **Q1 2024**: Dashboard avançado
- [ ] **Q2 2024**: Aplicativo mobile nativo
- [ ] **Q3 2024**: Integrações com ERP
- [ ] **Q4 2024**: IA para sugestões

---

<div align="center">

**⭐ Se você gostou do projeto, deixe uma estrela no GitHub!**

[![GitHub Stars](https://img.shields.io/github/stars/seu-usuario/mapos?style=social)](https://github.com/seu-usuario/mapos)

</div>