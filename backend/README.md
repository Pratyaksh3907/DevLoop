# DevLoop Backend API

FastAPI backend for the DevLoop AI-Powered Developer Workspace.

## 🚀 Quick Start

### Install Dependencies

```bash
# Create virtual environment
python -m venv venv

# Activate
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# Install packages
pip install -r requirements.txt
```

### Run Server

```bash
python run.py
```

API will be available at `http://localhost:8000`

### API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## 📁 Project Structure

```
app/
├── routes/              # API endpoints
│   ├── auth.py             # POST /auth/signup, /auth/login
│   ├── agent.py            # POST /agent/run
│   ├── code.py             # POST /code/execute, /code/debug
│   └── workspace.py        # POST /workspace/save
│
├── controllers/         # Business logic
│   ├── auth_controller.py
│   ├── agent_controller.py
│   ├── code_controller.py
│   └── workspace_controller.py
│
├── models/             # Pydantic models
│   ├── user.py
│   └── workspace.py
│
├── services/           # AI service placeholders
│   ├── code_generator.py
│   ├── code_executor.py
│   ├── code_debugger.py
│   ├── agent_manager.py
│   └── memory_manager.py
│
├── utils/              # Utilities
│   ├── jwt_handler.py
│   └── password_handler.py
│
├── config.py           # Configuration
└── main.py             # FastAPI app
```

## 📡 API Endpoints

### Authentication

#### POST `/auth/signup`
Register a new user.

**Request:**
```json
{
  "name": "John Doe",
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "username": "johndoe",
    "name": "John Doe"
  },
  "token": "jwt_token_here",
  "token_type": "bearer"
}
```

#### POST `/auth/login`
Authenticate user.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

### Agent

#### POST `/agent/run`
Execute AI agent.

**Request:**
```json
{
  "task": "Create a function to sort an array",
  "context": "Python, optimized",
  "agent_type": "code_generator"
}
```

### Code

#### POST `/code/execute`
Execute code (placeholder).

**Request:**
```json
{
  "code": "print('Hello World')",
  "language": "python",
  "stdin": ""
}
```

#### POST `/code/debug`
Debug code using AI (placeholder).

**Request:**
```json
{
  "code": "def func():\n  print(x)",
  "language": "python",
  "error_message": "NameError: name 'x' is not defined"
}
```

### Workspace

#### POST `/workspace/save`
Save workspace.

**Request:**
```json
{
  "name": "My Project",
  "description": "A cool project",
  "code": "print('Hello')",
  "language": "python"
}
```

## 🔐 Authentication

Uses JWT (JSON Web Tokens) for authentication:

1. User signs up or logs in
2. Receives JWT token
3. Includes token in `Authorization` header for protected endpoints:
   ```
   Authorization: Bearer <token>
   ```

## 🗄️ Database

### MongoDB Setup

**Local:**
```bash
# Install MongoDB
# Windows: Download from mongodb.com
# macOS: brew install mongodb-community
# Linux: Follow official docs

# Start MongoDB
mongod
```

**MongoDB Atlas (Cloud):**
1. Create free cluster at mongodb.com/atlas
2. Get connection string
3. Update `MONGODB_URL` in config

### Collections

- `users` - User accounts
- `workspaces` - Saved projects

## ⚙️ Configuration

### Environment Variables

Create `.env` file:

```env
# MongoDB
MONGODB_URL=mongodb://localhost:27017
MONGODB_DB_NAME=devloop

# JWT
JWT_SECRET_KEY=your-secret-key-change-in-production
JWT_ALGORITHM=HS256
JWT_ACCESS_TOKEN_EXPIRE_MINUTES=1440

# CORS
CORS_ORIGINS=["http://localhost:3000", "http://localhost:5173"]
```

### Settings

Configured in `app/config.py`:
- Database connection
- JWT settings
- CORS origins
- App metadata

## 🤖 AI Integration

### Placeholder Services

The following services contain placeholder implementations:

1. **Code Generator** (`services/code_generator.py`)
   - Integrate OpenAI GPT, Claude, or Gemini
   - Implement code generation from natural language

2. **Code Executor** (`services/code_executor.py`)
   - Set up Docker containers for isolation
   - Or use AWS Lambda, Judge0, Piston API
   - ⚠️ Never execute arbitrary code without sandboxing!

3. **Code Debugger** (`services/code_debugger.py`)
   - Integrate AI models for bug detection
   - Implement fix suggestions

4. **Agent Manager** (`services/agent_manager.py`)
   - Orchestrate multiple AI agents
   - Implement task planning and execution

5. **Memory Manager** (`services/memory_manager.py`)
   - Set up vector database (ChromaDB, Pinecone)
   - Implement semantic code search

### Integration Steps

1. Choose your AI provider (OpenAI, Anthropic, Google, etc.)
2. Install SDK: `pip install openai` or equivalent
3. Add API keys to `.env`
4. Replace placeholder code in services
5. Test integrations

## 🔒 Security

### Best Practices

- ✅ Passwords hashed with bcrypt
- ✅ JWT tokens for authentication
- ✅ CORS configured
- ⚠️ Change `JWT_SECRET_KEY` in production
- ⚠️ Use HTTPS in production
- ⚠️ Implement rate limiting
- ⚠️ Validate all inputs
- ⚠️ Never execute code without sandboxing

## 🧪 Testing

```bash
# Install test dependencies
pip install pytest pytest-asyncio httpx

# Run tests (when implemented)
pytest
```

## 📝 Dependencies

Main packages:
- FastAPI - Modern web framework
- Uvicorn - ASGI server
- Motor - Async MongoDB driver
- Pydantic - Data validation
- PyJWT - JWT tokens
- Passlib - Password hashing

## 🚀 Deployment

### Production Checklist

- [ ] Set strong `JWT_SECRET_KEY`
- [ ] Use production MongoDB (Atlas)
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Add rate limiting
- [ ] Implement logging
- [ ] Set up monitoring
- [ ] Add error tracking (Sentry)

### Deploy Options

- **Docker**: Create Dockerfile
- **Cloud**: AWS, GCP, Azure
- **Platform**: Heroku, Railway, Render
- **Serverless**: AWS Lambda with Mangum

---

**Built with FastAPI + MongoDB + JWT Authentication**
