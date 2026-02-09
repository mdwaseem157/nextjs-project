# AI Learning & IT Compliance Platform

A cross-platform AI-powered learning and IT compliance platform built with Next.js, FastAPI, Node.js, and n8n.

## 🏗️ Architecture

### Frontend
- **Next.js 15+** (App Router) - Web application with TypeScript and Tailwind CSS
- Mobile-responsive design ready for future React Native/Expo scaling

### Backend
- **FastAPI (Python)** - AI/GenAI logic, RAG implementation, n8n webhook receiver
- **Node.js (Express)** - High-speed API routes, Redis session management

### Infrastructure
- **PostgreSQL** (with pgvector) - Primary database with vector search for RAG
- **Redis** - Quiz session caching and real-time data
- **n8n** - Workflow automation orchestrator

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+
- Docker and Docker Compose

### Installation

1. **Clone and navigate to the project:**
```bash
cd learning-platform
```

2. **Set up environment variables:**
```bash
cp .env.example .env
```

3. **Start infrastructure services:**
```bash
docker-compose up -d
```

4. **Install and run Next.js (Web):**
```bash
npm install
npm run dev
```
Web app will be available at http://localhost:3000

5. **Install and run FastAPI backend:**
```bash
cd backend-python
pip install -r requirements.txt
python main.py
```
API will be available at http://localhost:8000

6. **Install and run Node.js backend:**
```bash
cd backend-node
npm install
npm run dev
```
API will be available at http://localhost:3001

### Access n8n Workflow Editor
- URL: http://localhost:5678
- Username: `admin`
- Password: `admin123`

## 📋 Key Features

### 1. AI Knowledge Stream
n8n workflow that:
- Takes a tech topic
- Searches YouTube/Web
- Uses LLM (Gemini/GPT-4) to generate 3-bullet summaries
- Creates 5-question interactive quizzes

### 2. Real-Time Assessment
- Interactive quiz interface
- AI-generated questions
- Results sync to Skill Dashboard
- Redis-cached sessions for performance

### 3. Compliance Guardian
- Upload IT policy PDFs
- AI parsing via n8n
- Daily Compliance Pulses
- Push notifications (Mobile) and Slack integration

### 4. Offline Learning (Future)
- SQLite/WatermelonDB for mobile
- Offline quiz attempts
- Sync when online

## 🗂️ Project Structure

```
learning-platform/
├── src/                    # Next.js application
│   ├── app/               # App Router pages
│   └── components/        # React components
├── backend-python/        # FastAPI backend
│   ├── main.py           # Entry point
│   └── requirements.txt  # Python dependencies
├── backend-node/         # Node.js backend
│   ├── index.js         # Express server
│   └── package.json     # Node dependencies
├── docker-compose.yml   # Infrastructure services
└── .env                 # Environment variables
```

## 🛠️ Tech Stack Rationale (2026)

| Technology | Why it's used |
|------------|---------------|
| **Next.js 15** | Best-in-class SEO, performance, and App Router for modern web apps |
| **FastAPI** | Native Python libraries for GenAI, RAG, and AI agents |
| **n8n** | Saves 100+ hours of integration coding (YouTube, Slack, Email) |
| **Tailwind CSS** | Utility-first CSS for rapid, responsive UI development |
| **PostgreSQL + pgvector** | Vector search for RAG-based AI knowledge retrieval |
| **Redis** | High-performance session caching for real-time quizzes |

## 📝 Development Roadmap

- [x] Project initialization
- [x] Next.js web app setup
- [x] FastAPI backend structure
- [x] Node.js backend structure
- [x] Docker infrastructure
- [ ] Shared UI components
- [ ] AI Knowledge Stream integration
- [ ] Quiz interface
- [ ] Compliance Guardian
- [ ] Mobile app (React Native/Expo)

## 🔐 Environment Variables

See `.env.example` for all required environment variables.

## 📚 API Documentation

- **FastAPI Docs**: http://localhost:8000/docs
- **Node.js Health**: http://localhost:3001/health

## 🤝 Contributing

This is a learning platform project. Feel free to extend and customize!

## 📄 License

MIT
