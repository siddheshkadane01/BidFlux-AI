#+#+#+#+###############################################################################
# 🚀 BidFlux AI - Real-Time Reverse Auction Platform

A modern, scalable reverse auction platform where buyers create auctions and sellers compete with progressively lower bids. Includes real-time updates via Socket.IO and an AI microservice (FastAPI) for placeholder recommendations.

## 🏗️ Monorepo Structure

```
BidFlux_AI/
├── frontend/          # React + TypeScript + Vite + Tailwind
├── backend/           # Node.js + Express + TypeScript + Socket.IO
├── ai-service/        # Python + FastAPI
└── docker-compose.yml # Docker orchestration
```

## ▶️ Run (Dev mode, no Docker)

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### AI service
```bash
cd ai-service
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## 🐳 Run (Docker)

```bash
docker-compose up --build
```

## 🔧 Environment Variables

Each service has its own `.env.example`. Copy it to `.env` and set values.

## 📚 Docs

- `QUICK_START.md`
- `PROJECT_STRUCTURE.md`
- `LEARNING_GUIDE.md`
- `SETUP_COMPLETE.md`
- **MongoDB Atlas** for cloud database
- **Redis** (planned) for caching and session management

## 🎯 Key Features

1. **Real-Time Bidding**: Instant bid updates via WebSocket
2. **Role-Based Auth**: Separate buyer and seller workflows
3. **AI Insights**: Budget recommendations and win probability predictions
4. **Secure**: JWT-based authentication with refresh tokens
5. **Scalable**: Microservices architecture with Docker

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- Docker & Docker Compose
- MongoDB (local or Atlas)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd BidFlux_AI
   ```

2. **Set up Frontend**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```

3. **Set up Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```

4. **Set up AI Service**
   ```bash
   cd ai-service
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   cp .env.example .env
   uvicorn app.main:app --reload
   ```

### Docker Setup (Recommended for Production)

```bash
docker-compose up --build
```

## 🔧 Environment Variables

Create `.env` files in each service directory. See `.env.example` files for required variables.

## 📚 Learning Path

This project covers:
- **TypeScript**: Type-safe development in both frontend and backend
- **Real-time Communication**: WebSocket implementation with Socket.IO
- **Authentication**: JWT-based auth with role management
- **API Design**: RESTful principles and validation
- **Database**: NoSQL with MongoDB and Mongoose ODM
- **AI/ML Integration**: Building and serving ML models via API
- **DevOps**: Docker containerization and multi-service orchestration
- **Modern Frontend**: React hooks, state management, and real-time UI updates

## 🚀 Development Workflow

1. Start all services via Docker Compose OR run each service individually
2. Frontend runs on `http://localhost:5173`
3. Backend API on `http://localhost:3000`
4. AI Service on `http://localhost:8000`

## 📝 License

MIT License - feel free to use for learning and personal projects!
=======
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
>>>>>>> origin/main
