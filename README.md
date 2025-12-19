# DevLoop — AI-Powered Developer Workspace

**DevLoop** is a full-stack AI-powered coding workspace that enables developers to generate, debug, and execute code using intelligent agents.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🤖 **AI Code Generation** - Generate production-ready code from natural language
- 🐛 **Intelligent Debugging** - AI-powered bug detection and fixes
- ⚡ **Code Execution** - Run code in isolated environments
- 💾 **Workspace Management** - Save and manage your projects
- 🎨 **Beautiful UI** - Cyber-themed glassmorphic design
- 🔐 **Secure Authentication** - JWT-based user authentication

## 🏗️ Project Structure

```
DevLoop/
├── frontend/          # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Landing, Login, Signup, Playground
│   │   ├── context/      # Authentication context
│   │   ├── services/     # API services
│   │   └── styles/       # Global CSS
│   └── package.json
│
└── backend/           # FastAPI + MongoDB
    ├── app/
    │   ├── routes/       # API endpoints
    │   ├── controllers/  # Business logic
    │   ├── models/       # Pydantic models
    │   ├── services/     # AI service placeholders
    │   └── utils/        # JWT, password handling
    └── requirements.txt
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **MongoDB** (or MongoDB Atlas)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at `http://localhost:3000`

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (optional)
# Copy .env.example and configure your settings

# Run server
python run.py
```

Backend will run at `http://localhost:8000`

## 🎨 Design System

### Color Palette

- **Cyber Blue**: `#3B82F6`
- **Neon Purple**: `#A855F7`
- **Vivid Sky**: `#0EA5E9`
- **Slate Dark**: `#0F172A`
- **Gunmetal**: `#1E293B`
- **AI Glow Green**: `#00F5A0`
- **Electric Pink**: `#FF2770`

### UI Components

- Glassmorphism cards with backdrop blur
- Gradient borders (Cyber Blue → Neon Purple)
- Glow effects on hover and focus
- Framer Motion animations
- Responsive design

## 📡 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Agent
- `POST /agent/run` - Execute AI agent

### Code
- `POST /code/execute` - Execute code
- `POST /code/debug` - Debug code

### Workspace
- `POST /workspace/save` - Save workspace

## 🔧 Configuration

### Frontend (`frontend/tailwind.config.js`)
- Custom color scheme
- Glassmorphism utilities
- Gradient backgrounds

### Backend (`backend/app/config.py`)
- MongoDB connection
- JWT settings
- CORS configuration

## 🤖 AI Integration

The backend includes placeholder files for AI services. To integrate your AI models:

1. **Code Generator** (`backend/app/services/code_generator.py`)
   - Integrate OpenAI, Claude, or Gemini
   - Implement code generation logic

2. **Code Executor** (`backend/app/services/code_executor.py`)
   - Set up Docker containers or cloud functions
   - Implement secure sandboxed execution

3. **Code Debugger** (`backend/app/services/code_debugger.py`)
   - Integrate AI debugging models
   - Implement error analysis

4. **Agent Manager** (`backend/app/services/agent_manager.py`)
   - Orchestrate multiple AI agents
   - Implement task planning

5. **Memory Manager** (`backend/app/services/memory_manager.py`)
   - Set up vector database (ChromaDB, Pinecone)
   - Implement context management

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```env
MONGODB_URL=mongodb://localhost:27017
MONGODB_DB_NAME=devloop
JWT_SECRET_KEY=your-secret-key-here
JWT_ALGORITHM=HS256
```

## 🛠️ Development

### Frontend Development
```bash
cd frontend
npm run dev    # Start dev server
npm run build  # Build for production
```

### Backend Development
```bash
cd backend
python run.py  # Start with auto-reload
```

## 📚 Tech Stack

### Frontend
- React 18
- Vite 5
- TailwindCSS 3
- Framer Motion
- Lucide React (icons)
- Axios
- React Router

### Backend
- FastAPI
- MongoDB (Motor async driver)
- Pydantic
- PyJWT
- Passlib (bcrypt)
- Uvicorn

## 🎯 Next Steps

1. **Install MongoDB** and start the service
2. **Install frontend dependencies** and start dev server
3. **Install backend dependencies** and start API server
4. **Integrate AI models** into the service placeholders
5. **Test the complete flow** from UI to backend

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

Built with modern web technologies and designed for the future of AI-assisted development.

---

**Happy Coding with DevLoop! 🚀**
