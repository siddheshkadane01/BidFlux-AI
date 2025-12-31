# 🚀 Quick Start Guide

## Prerequisites
- Node.js 18+ (Download: https://nodejs.org)
- Python 3.10+ (Download: https://python.org)
- MongoDB (Local or Atlas: https://www.mongodb.com/atlas)

## Installation

### 1. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if needed
npm run dev
```
Access at: http://localhost:5173

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env - update MONGODB_URI if using Atlas
npm run dev
```
Access at: http://localhost:3000

### 3. AI Service Setup
```bash
cd ai-service
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```
Access at: http://localhost:8000/docs

## Test the Application

1. Open http://localhost:5173
2. Click "Register"
3. Create an account (try both buyer and seller)
4. Explore the dashboard!

## Docker Setup (Alternative)

```bash
# Start all services
docker-compose up --build

# Stop all services
docker-compose down
```

## Troubleshooting

### MongoDB Connection Error
- **Local MongoDB**: Make sure MongoDB is running (`mongod`)
- **MongoDB Atlas**: Update `MONGODB_URI` in `backend/.env` with your Atlas connection string

### Port Already in Use
Change ports in respective `.env` files:
- Frontend: `VITE_API_URL` and `VITE_SOCKET_URL`
- Backend: `PORT`
- AI Service: Change in `uvicorn` command

### Python Package Installation Fails
- Update pip: `pip install --upgrade pip`
- Check Python version: `python3 --version` (should be 3.10+)

## Next Steps

1. Read [LEARNING_GUIDE.md](LEARNING_GUIDE.md) for deep understanding
2. Check API documentation:
   - Backend: Start server and check routes in code
   - AI Service: http://localhost:8000/docs (automatic Swagger docs!)
3. Start building features! 🎉
