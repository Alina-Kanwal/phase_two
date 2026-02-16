# Quickstart Guide: Backend API

**Feature**: Backend API with JWT Authentication
**Date**: 2026-02-16
**Prerequisites**: Python 3.10+, PostgreSQL database (Neon), Better Auth configured

## Overview

This guide provides step-by-step instructions to set up and run the backend API locally. The API provides RESTful task CRUD endpoints with JWT authentication and user isolation.

## Prerequisites

Before starting, ensure you have:

1. **Python 3.10 or higher** installed
2. **Neon PostgreSQL database** provisioned with connection URL
3. **Better Auth** configured on frontend with shared secret
4. **Git** for version control

## Environment Setup

### 1. Clone Repository and Navigate to Backend

```bash
cd backend/
```

### 2. Create Python Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

**Required packages** (requirements.txt):
```
fastapi==0.104.1
sqlmodel==0.0.14
pyjwt==2.8.0
python-dotenv==1.0.0
uvicorn[standard]==0.24.0
psycopg2-binary==2.9.9
```

### 4. Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database connection (from Neon PostgreSQL)
NEON_DB_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require

# JWT verification secret (MUST match frontend Better Auth secret)
BETTER_AUTH_SECRET=your-shared-secret-here

# Frontend Better Auth URL (optional, for reference)
BETTER_AUTH_URL=http://localhost:3000/api/auth
```

**Important**:
- `BETTER_AUTH_SECRET` MUST be identical to the secret used by Better Auth on the frontend
- Never commit `.env` file to version control
- Use strong, random secrets in production

### 5. Initialize Database Schema

Run the database initialization script:

```bash
python -m scripts.init_db
```

Or manually create the schema using the SQL from `data-model.md`:

```sql
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(255) NOT NULL,
    title VARCHAR(500) NOT NULL CHECK (length(title) >= 1),
    description TEXT,
    completed BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP NOT NULL DEFAULT now(),
    updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_user_completed ON tasks(user_id, completed);
CREATE INDEX idx_tasks_user_created ON tasks(user_id, created_at DESC);
```

## Running the API

### Development Mode

Start the API server with auto-reload:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **Base URL**: http://localhost:8000
- **API Endpoints**: http://localhost:8000/api/tasks
- **API Docs**: http://localhost:8000/docs (Swagger UI)
- **OpenAPI Schema**: http://localhost:8000/openapi.json

### Production Mode

For production deployment:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

**Production considerations**:
- Use environment variables (not .env file)
- Enable HTTPS/TLS
- Configure proper CORS origins
- Set up logging and monitoring
- Use process manager (systemd, supervisor)

## Testing the API

### 1. Health Check (No Auth Required)

```bash
curl http://localhost:8000/
```

Expected response:
```json
{"status": "ok", "message": "Backend API is running"}
```

### 2. Get JWT Token from Frontend

First, log in via the frontend application to obtain a JWT token. The token will be in the response or stored in cookies.

For testing, you can create a test token (if you have the secret):

```python
import jwt
from datetime import datetime, timedelta

payload = {
    "user_id": "test_user_123",
    "email": "test@example.com",
    "exp": datetime.utcnow() + timedelta(hours=1)
}

token = jwt.encode(payload, "your-shared-secret-here", algorithm="HS256")
print(token)
```

### 3. Test Authenticated Endpoints

**List tasks**:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:8000/api/tasks
```

**Create task**:
```bash
curl -X POST \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}' \
     http://localhost:8000/api/tasks
```

**Get single task**:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:8000/api/tasks/{task_id}
```

**Update task**:
```bash
curl -X PUT \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"title": "Buy groceries and cook dinner"}' \
     http://localhost:8000/api/tasks/{task_id}
```

**Toggle completion**:
```bash
curl -X PATCH \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:8000/api/tasks/{task_id}/complete
```

**Delete task**:
```bash
curl -X DELETE \
     -H "Authorization: Bearer YOUR_JWT_TOKEN" \
     http://localhost:8000/api/tasks/{task_id}
```

## Running Tests

### Install Test Dependencies

```bash
pip install pytest pytest-cov httpx
```

### Run All Tests

```bash
pytest
```

### Run with Coverage

```bash
pytest --cov=. --cov-report=html
```

### Run Specific Test Files

```bash
# Test authentication
pytest tests/test_auth.py

# Test task routes
pytest tests/test_task_routes.py

# Test task service
pytest tests/test_task_service.py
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
├── services/
│   └── task_service.py  # Task business logic
├── routes/
│   └── tasks.py         # Task API endpoints
├── .env                 # Environment variables (not committed)
├── .env.example         # Environment template
└── requirements.txt     # Python dependencies

tests/
├── conftest.py          # Pytest fixtures
├── test_auth.py         # Authentication tests
├── test_task_routes.py  # API endpoint tests
└── test_task_service.py # Service layer tests
```

## Common Issues

### Issue: "Invalid or expired token"

**Cause**: JWT token is invalid, expired, or secret mismatch

**Solution**:
1. Verify `BETTER_AUTH_SECRET` matches frontend configuration
2. Check token expiration time
3. Ensure token is sent in `Authorization: Bearer {token}` format

### Issue: "Database connection failed"

**Cause**: Invalid database URL or database unreachable

**Solution**:
1. Verify `NEON_DB_URL` is correct
2. Check database is running and accessible
3. Verify SSL mode is set correctly (`?sslmode=require` for Neon)

### Issue: "Task not found" when task exists

**Cause**: Attempting to access another user's task (user isolation)

**Solution**:
1. Verify JWT token contains correct `user_id`
2. Check task was created by the same user
3. User isolation is working correctly (expected behavior)

### Issue: "CORS error" from frontend

**Cause**: CORS not configured for frontend origin

**Solution**:
1. Add frontend origin to CORS middleware in `main.py`
2. Allow `Authorization` header in CORS configuration
3. Enable credentials if using cookies

## Next Steps

After completing the quickstart:

1. **Review API Documentation**: Visit http://localhost:8000/docs for interactive API documentation
2. **Run Tests**: Execute `pytest` to verify all functionality
3. **Integrate with Frontend**: Update frontend API client to point to backend URL
4. **Deploy**: Follow deployment guide for production setup

## Development Workflow

### Making Changes

1. Create a new branch for your feature
2. Make changes following the spec-driven process
3. Run tests to verify functionality
4. Update documentation if needed
5. Commit changes with descriptive messages

### Adding New Endpoints

1. Update feature specification in `specs/002-backend-api/spec.md`
2. Update OpenAPI contract in `specs/002-backend-api/contracts/openapi.yaml`
3. Add Pydantic schemas in `schemas.py`
4. Implement service logic in `services/`
5. Add route handlers in `routes/`
6. Write tests in `tests/`

## Security Checklist

Before deploying to production:

- [ ] Change `BETTER_AUTH_SECRET` to a strong, random value
- [ ] Use environment variables (not .env file)
- [ ] Enable HTTPS/TLS
- [ ] Configure proper CORS origins (not wildcard)
- [ ] Set up logging and monitoring
- [ ] Review and test all authentication flows
- [ ] Verify user isolation is enforced
- [ ] Test error handling for all edge cases
- [ ] Enable rate limiting (if needed)
- [ ] Set up database backups

## Support

For issues or questions:
- Review feature specification: `specs/002-backend-api/spec.md`
- Check implementation plan: `specs/002-backend-api/plan.md`
- Review data model: `specs/002-backend-api/data-model.md`
- Consult API contracts: `specs/002-backend-api/contracts/openapi.yaml`

## References

- FastAPI Documentation: https://fastapi.tiangolo.com/
- SQLModel Documentation: https://sqlmodel.tiangolo.com/
- Neon PostgreSQL: https://neon.tech/docs
- PyJWT Documentation: https://pyjwt.readthedocs.io/
