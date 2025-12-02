# Open to Work

Plataforma web que conecta profissionais (alunos) com empresas através de demandas de projetos. Empresas podem publicar demandas e profissionais podem enviar propostas para trabalhar nos projetos.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Como Executar](#como-executar)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Funcionalidades](#funcionalidades)
- [API Endpoints](#api-endpoints)
- [Autenticação](#autenticação)

## 🎯 Sobre o Projeto

Open to Work é uma plataforma que facilita a conexão entre empresas que precisam de profissionais para projetos e profissionais (alunos) que estão em busca de oportunidades de trabalho. A aplicação permite:

- **Empresas**: Publicar demandas de projetos, gerenciar propostas recebidas e acompanhar projetos
- **Profissionais**: Visualizar demandas disponíveis, enviar propostas e gerenciar seus projetos e propostas

## 🛠 Tecnologias

### Backend
- **Node.js** com **Express**
- **JWT** para autenticação
- **bcryptjs** para hash de senhas
- Armazenamento em arquivos JSON (banco de dados simples)

### Frontend
- **React 18** com **Vite**
- **React Router** para navegação
- **React Query** para gerenciamento de estado e cache
- **shadcn/ui** (Radix UI) para componentes
- **Tailwind CSS** para estilização
- **React Hook Form** + **Zod** para formulários e validação

## 📦 Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd open-to-work
```

2. Instale as dependências do backend:
```bash
cd backend
npm install
```

3. Instale as dependências do frontend:
```bash
cd ../front-end
npm install
```

## ▶️ Como Executar

### Backend

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. (Opcional) Popule o banco de dados com dados iniciais:
```bash
node scripts/seed.js
```

3. Inicie o servidor:
```bash
# Modo desenvolvimento (com auto-reload)
npm run dev

# Modo produção
npm start
```

O servidor estará rodando em `http://localhost:3001`

### Frontend

1. Navegue até a pasta do frontend:
```bash
cd front-end
```

2. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou outra porta disponível)

### Executando Ambos

Para executar backend e frontend simultaneamente, abra dois terminais:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd front-end
npm run dev
```

## 📁 Estrutura do Projeto

```
open-to-work/
├── backend/                    # API Backend
│   ├── controllers/           # Controllers (lógica de controle)
│   ├── data/                  # Arquivos JSON (banco de dados)
│   ├── middleware/            # Middlewares (auth, etc)
│   ├── models/                # Models (acesso a dados)
│   ├── routes/                # Rotas da API
│   ├── scripts/               # Scripts utilitários
│   ├── services/              # Services (lógica de negócio)
│   └── server.js              # Arquivo principal do servidor
│
└── front-end/                 # Aplicação React
    ├── src/
    │   ├── api/               # Cliente API
    │   ├── components/        # Componentes React
    │   │   └── ui/            # Componentes shadcn/ui
    │   ├── contexts/          # Contextos React (Auth, etc)
    │   ├── hooks/             # Custom hooks
    │   ├── lib/               # Utilitários
    │   ├── pages/             # Páginas da aplicação
    │   └── utils/             # Funções utilitárias
    └── public/                # Arquivos estáticos
```

## ✨ Funcionalidades

### Para Empresas
- ✅ Cadastro e login
- ✅ Publicar demandas de projetos
- ✅ Visualizar e gerenciar propostas recebidas
- ✅ Gerenciar projetos ativos
- ✅ Editar perfil da empresa

### Para Profissionais
- ✅ Cadastro e login
- ✅ Visualizar demandas disponíveis
- ✅ Enviar propostas para demandas
- ✅ Gerenciar propostas enviadas
- ✅ Visualizar e editar perfil profissional
- ✅ Filtrar demandas por categoria

### Gerais
- ✅ Sistema de autenticação com JWT
- ✅ Rotas protegidas
- ✅ Interface moderna e responsiva
- ✅ Notificações toast

## 🔌 API Endpoints

### Autenticação
- `POST /api/auth/register` - Registra um novo usuário
- `POST /api/auth/login` - Faz login e retorna token JWT

### Profissionais
- `GET /api/professionals` - Lista todos os profissionais
- `GET /api/professionals/:id` - Obtém um profissional por ID

### Demandas
- `GET /api/demands` - Lista todas as demandas
- `GET /api/demands/:id` - Obtém uma demanda por ID
- `POST /api/demands` - Cria uma nova demanda (requer autenticação)

### Propostas
- `POST /api/proposals` - Cria uma nova proposta (requer autenticação)
- `GET /api/proposals/demand/:demandId` - Lista propostas de uma demanda

### Health Check
- `GET /api/health` - Verifica se a API está rodando

## 🔐 Autenticação

A aplicação utiliza JWT (JSON Web Tokens) para autenticação. Após fazer login, o token é armazenado no localStorage e enviado em todas as requisições autenticadas através do header `Authorization`.

### Rotas Protegidas

As seguintes rotas requerem autenticação:
- `/EditarPerfilAluno`
- `/EditarPerfilEmpresa`
- `/GerenciarProjeto`
- `/MeusProjetos`
- `/VerPropostas`
- `/MinhasPropostas`

### Uso do Middleware

No backend, rotas protegidas utilizam o middleware `authenticate`:

```javascript
import { authenticate } from '../middleware/auth.js';

router.post('/protected-route', authenticate, YourController.method);
```

O middleware adiciona `req.userId` e `req.userEmail` à requisição quando o token é válido.

## 🗄️ Banco de Dados

Atualmente, o projeto utiliza arquivos JSON para armazenamento de dados localizados em `backend/data/`:
- `users.json` - Usuários do sistema
- `professionals.json` - Profissionais cadastrados
- `demands.json` - Demandas de projetos
- `proposals.json` - Propostas enviadas

## 🔧 Variáveis de Ambiente (Opcional)

Crie um arquivo `.env` na pasta `backend/`:

```env
PORT=3001
JWT_SECRET=your-secret-key-change-in-production
```

## 📝 Scripts Disponíveis

### Backend
- `npm start` - Inicia o servidor em modo produção
- `npm run dev` - Inicia o servidor em modo desenvolvimento com auto-reload

### Frontend
- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria build de produção
- `npm run preview` - Preview do build de produção
- `npm run lint` - Executa o linter


