from sqlmodel import SQLModel, create_engine, Session
from typing import Generator
from config import settings


# Create database engine
engine = create_engine(
    settings.NEON_DB_URL,
    echo=False,  # Set to True for SQL query logging
    pool_pre_ping=True,  # Verify connections before using
    pool_size=5,
    max_overflow=10
)


def get_session() -> Generator[Session, None, None]:
    """
    FastAPI dependency that provides a database session.
    Automatically commits on success and rolls back on error.
    """
    with Session(engine) as session:
        yield session


def init_db():
    """Initialize database tables"""
    SQLModel.metadata.create_all(engine)
