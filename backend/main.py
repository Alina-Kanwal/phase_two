from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
from config import settings
from db import init_db
from exceptions import UnauthorizedException, ForbiddenException, NotFoundException
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events"""
    # Startup
    logger.info("Starting up backend API...")

    # Validate required environment variables
    try:
        _ = settings.NEON_DB_URL
        _ = settings.BETTER_AUTH_SECRET
        logger.info("✓ Environment variables validated")
    except Exception as e:
        logger.error(f"✗ Missing required environment variables: {e}")
        raise

    # Initialize database
    try:
        init_db()
        logger.info("✓ Database initialized")
    except Exception as e:
        logger.error(f"✗ Database initialization failed: {e}")
        raise

    logger.info("✓ Backend API started successfully")

    yield

    # Shutdown
    logger.info("Shutting down backend API...")


# Create FastAPI app
app = FastAPI(
    title="Todo API",
    description="RESTful API for task management with JWT authentication and user isolation",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
allow_origins = [
    "http://localhost:3000",  # Frontend development
    "http://localhost:3001",  # Alternative frontend port
]
if settings.FRONTEND_URL:
    allow_origins.append(settings.FRONTEND_URL)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allow_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


# Exception handlers
@app.exception_handler(UnauthorizedException)
async def unauthorized_exception_handler(request: Request, exc: UnauthorizedException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "status_code": exc.status_code},
        headers=exc.headers
    )


@app.exception_handler(ForbiddenException)
async def forbidden_exception_handler(request: Request, exc: ForbiddenException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "status_code": exc.status_code}
    )


@app.exception_handler(NotFoundException)
async def not_found_exception_handler(request: Request, exc: NotFoundException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail, "status_code": exc.status_code}
    )


@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error", "status_code": 500}
    )


# Root endpoint
@app.get("/")
async def root():
    return {"status": "ok", "message": "Backend API is running"}


# Health check endpoint
@app.get("/health")
async def health():
    return {"status": "healthy"}


# Register routers
from routes.tasks import router as tasks_router
app.include_router(tasks_router)

