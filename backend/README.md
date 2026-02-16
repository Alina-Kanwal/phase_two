---
title: Phase Two Backend
emoji: 🚀
colorFrom: blue
colorTo: green
sdk: docker
pinned: false
---

# Backend API

FastAPI backend with JWT authentication and user isolation for task management.

## Quick Start

### Prerequisites

- Python 3.10+
- Neon PostgreSQL database
- Better Auth configured on frontend

### Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Initialize database:
```bash
python -m scripts.init_db
```

### Run

Development mode:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

Production mode:
```bash
uvicorn main:app --host 0.0.0.0 --port 8001 --workers 4
```

### Docker

Build and run with Docker:
```bash
docker build -t todo-backend .
docker run -p 8001:8001 --env-file .env todo-backend
```

### API Documentation

- Swagger UI: http://localhost:8001/docs
- OpenAPI Schema: http://localhost:8001/openapi.json

### Testing

```bash
pytest
```

## Project Structure

```
backend/
├── main.py              # FastAPI app entry point
├── models.py            # SQLModel database models
├── schemas.py           # Pydantic request/response schemas
├── db.py                # Database session management
├── auth.py              # JWT verification dependency
├── config.py            # Environment configuration
├── exceptions.py        # Custom exception classes
├── services/            # Business logic layer
│   └── task_service.py
├── routes/              # API route handlers
│   └── tasks.py
└── requirements.txt     # Python dependencies
```

## Environment Variables

- `NEON_DB_URL`: PostgreSQL connection string
- `BETTER_AUTH_SECRET`: Shared secret for JWT verification (must match frontend)
- `BETTER_AUTH_URL`: Frontend Better Auth URL (optional)

## API Endpoints

All endpoints require JWT authentication via `Authorization: Bearer <token>` header.

- `GET /api/tasks` - List all user's tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get single task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/complete` - Toggle task completion

## Security

- All endpoints protected with JWT verification
- User isolation enforced at database query level
- No secrets in code (use .env file)
- Input validation via Pydantic models

For detailed setup instructions, see `/specs/002-backend-api/quickstart.md`

## Security

- All endpoints protected with JWT verification
- User isolation enforced at database query level
- No secrets in code (use .env file)
- Input validation via Pydantic models

For detailed setup instructions, see `/specs/002-backend-api/quickstart.md`

## Security

- All endpoints protected with JWT verification
- User isolation enforced at database query level
- No secrets in code (use .env file)
- Input validation via Pydantic models

For detailed setup instructions, see `/specs/002-backend-api/quickstart.md`

## Security

- All endpoints protected with JWT verification
- User isolation enforced at database query level
- No secrets in code (use .env file)
- Input validation via Pydantic models

For detailed setup instructions, see `/specs/002-backend-api/quickstart.md`


