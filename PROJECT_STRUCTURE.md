# 📁 Project Structure

```
BidFlux_AI/
│
├── 📄 README.md                      # Main project documentation
├── 📄 LEARNING_GUIDE.md              # Comprehensive learning resource
├── 📄 QUICK_START.md                 # Quick setup instructions
├── 📄 .gitignore                     # Git ignore rules
├── 📄 docker-compose.yml             # Multi-service Docker orchestration
│
├── 📁 frontend/                      # React + TypeScript + Vite
│   ├── 📄 package.json               # Dependencies & scripts
│   ├── 📄 tsconfig.json              # TypeScript configuration
│   ├── 📄 vite.config.ts             # Vite build configuration
│   ├── 📄 tailwind.config.js         # Tailwind CSS configuration
│   ├── 📄 postcss.config.js          # PostCSS configuration
│   ├── 📄 .env                       # Environment variables
│   ├── 📄 .env.example               # Environment template
│   ├── 📄 Dockerfile                 # Docker container definition
│   ├── 📄 nginx.conf                 # Nginx configuration for production
│   ├── 📄 index.html                 # HTML entry point
│   │
│   └── 📁 src/
│       ├── 📄 main.tsx               # Application entry point
│       ├── 📄 App.tsx                # Main app component with routing
│       ├── 📄 index.css              # Global styles (Tailwind)
│       │
│       ├── 📁 components/            # Reusable React components
│       │   └── (components will go here)
│       │
│       ├── 📁 pages/                 # Page components
│       │   ├── 📄 LoginPage.tsx      # Login screen
│       │   ├── 📄 RegisterPage.tsx   # Registration screen
│       │   ├── 📄 DashboardPage.tsx  # Main dashboard
│       │   ├── 📄 AuctionDetailPage.tsx  # Auction detail view
│       │   └── 📄 CreateAuctionPage.tsx  # Create auction form
│       │
│       ├── 📁 context/               # React Context (global state)
│       │   └── 📄 AuthContext.tsx    # Authentication state management
│       │
│       ├── 📁 utils/                 # Utility functions
│       │   ├── 📄 apiClient.ts       # Axios instance with interceptors
│       │   └── 📄 socketService.ts   # Socket.IO connection manager
│       │
│       └── 📁 types/                 # TypeScript type definitions
│           └── 📄 index.ts           # Shared types/interfaces
│
├── 📁 backend/                       # Node.js + Express + TypeScript
│   ├── 📄 package.json               # Dependencies & scripts
│   ├── 📄 tsconfig.json              # TypeScript configuration
│   ├── 📄 .env                       # Environment variables
│   ├── 📄 .env.example               # Environment template
│   ├── 📄 Dockerfile                 # Docker container definition
│   │
│   └── 📁 src/
│       ├── 📄 server.ts              # Application entry point
│       │
│       ├── 📁 config/                # Configuration files
│       │   ├── 📄 database.ts        # MongoDB connection
│       │   └── 📄 socket.ts          # Socket.IO initialization & handlers
│       │
│       ├── 📁 models/                # Mongoose schemas
│       │   ├── 📄 user.model.ts      # User schema (email, password, role)
│       │   ├── 📄 auction.model.ts   # Auction schema
│       │   └── 📄 bid.model.ts       # Bid schema
│       │
│       ├── 📁 controllers/           # Request handlers (business logic)
│       │   ├── 📄 auth.controller.ts # Authentication logic
│       │   ├── (auction.controller.ts - to be added)
│       │   └── (bid.controller.ts - to be added)
│       │
│       ├── 📁 routes/                # API route definitions
│       │   ├── 📄 auth.routes.ts     # /api/auth routes
│       │   ├── 📄 auction.routes.ts  # /api/auctions routes
│       │   └── 📄 bid.routes.ts      # /api/bids routes
│       │
│       ├── 📁 middleware/            # Express middleware
│       │   ├── 📄 auth.middleware.ts # JWT verification
│       │   └── 📄 error.middleware.ts # Error handling
│       │
│       ├── 📁 services/              # Business logic layer
│       │   └── (services will go here)
│       │
│       ├── 📁 types/                 # TypeScript types
│       │   └── (type definitions)
│       │
│       └── 📁 utils/                 # Utility functions
│           └── (utilities will go here)
│
└── 📁 ai-service/                    # Python + FastAPI
    ├── 📄 requirements.txt           # Python dependencies
    ├── 📄 .env                       # Environment variables
    ├── 📄 .env.example               # Environment template
    ├── 📄 Dockerfile                 # Docker container definition
    ├── 📁 venv/                      # Python virtual environment
    │
    └── 📁 app/
        ├── 📄 __init__.py            # Python package marker
        ├── 📄 main.py                # FastAPI application entry
        │
        ├── 📁 models/                # Pydantic models (data validation)
        │   ├── 📄 __init__.py
        │   └── 📄 schemas.py         # Request/response models
        │
        ├── 📁 routes/                # API routes
        │   ├── 📄 __init__.py
        │   └── 📄 ai_routes.py       # /api/ai routes
        │
        ├── 📁 services/              # Business logic
        │   ├── 📄 __init__.py
        │   └── 📄 ai_service.py      # ML algorithms & predictions
        │
        └── 📁 utils/                 # Utility functions
            └── 📄 __init__.py
```

## 📊 Key File Purposes

### Frontend
- **`apiClient.ts`**: Handles all HTTP requests, auto-refreshes expired tokens
- **`socketService.ts`**: Manages WebSocket connections for real-time updates
- **`AuthContext.tsx`**: Provides authentication state to entire app
- **`App.tsx`**: Defines routes and protected route logic

### Backend
- **`server.ts`**: Initializes Express, Socket.IO, connects to MongoDB
- **`socket.ts`**: Real-time bidding logic (join rooms, place bids, broadcast updates)
- **`auth.middleware.ts`**: Verifies JWT tokens before accessing protected routes
- **`*.model.ts`**: Database schemas with validation rules
- **`*.controller.ts`**: Business logic for handling requests

### AI Service
- **`main.py`**: FastAPI app with CORS and route registration
- **`schemas.py`**: Pydantic models for request/response validation
- **`ai_service.py`**: ML algorithms (currently rule-based, ready for ML models)

## 🔄 Data Flow

```
User Action (Frontend)
    ↓
HTTP Request (apiClient) OR WebSocket Event (socketService)
    ↓
Backend (Express/Socket.IO)
    ↓
Middleware (Auth Check)
    ↓
Controller (Business Logic)
    ↓
Model (Database)
    ↓
Response → Frontend Updates UI
```

## 🎯 What's Next?

This structure is **production-ready**! You can now:
1. Add more features (auction CRUD, bid history, user profiles)
2. Improve AI algorithms (train ML models)
3. Add testing (Jest for frontend/backend, pytest for Python)
4. Deploy to cloud (Docker makes it easy!)

Happy coding! 🚀
