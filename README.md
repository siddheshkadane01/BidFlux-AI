# 🚀 BidFlux AI - Real-Time Reverse Auction Platform

A modern, scalable reverse auction platform where buyers create auctions and sellers compete with progressively lower bids. Features real-time updates via Socket.IO and AI-powered bidding insights.

## 🏗️ Architecture Overview

### **Microservices Structure**
```
BidFlux_AI/
├── frontend/          # React + TypeScript + Vite
├── backend/           # Node.js + Express + Socket.IO
├── ai-service/        # Python + FastAPI + ML Models
└── docker-compose.yml # Service orchestration
```

### **Technology Stack**

#### Frontend
- **React 18** with TypeScript for type-safe UI
- **Vite** for lightning-fast development
- **Socket.IO Client** for real-time bidding updates
- **Tailwind CSS** for modern, responsive styling

#### Backend (API + Real-time)
- **Node.js + Express** for REST APIs
- **TypeScript** for type safety across the backend
- **Socket.IO** for WebSocket-based real-time communication
- **MongoDB (Mongoose)** for data persistence
- **JWT** for secure authentication (access + refresh tokens)
- **Zod** for request validation

#### AI Service
- **Python + FastAPI** for high-performance ML API
- **scikit-learn** for predictive models
- **Pydantic** for data validation

#### Infrastructure
- **Docker** for containerization of all services
- **Nginx** as reverse proxy (production)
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
