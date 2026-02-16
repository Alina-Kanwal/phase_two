from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings loaded from environment variables"""

    # Database
    NEON_DB_URL: str

    # Authentication
    BETTER_AUTH_SECRET: str
    BETTER_AUTH_URL: Optional[str] = None

    # Frontend
    FRONTEND_URL: Optional[str] = None

    # JWT Configuration
    JWT_ALGORITHM: str = "HS256"

    class Config:
        env_file = ".env"
        case_sensitive = True


# Global settings instance
settings = Settings()

