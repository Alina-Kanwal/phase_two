"""
Database initialization script.

This script creates all database tables defined in SQLModel models.
Run this before starting the API for the first time.

Usage:
    python -m scripts.init_db
"""

import sys
import os

# Add parent directory to path to import backend modules
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from db import engine, init_db
from config import settings
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def main():
    """Initialize database schema"""
    try:
        logger.info("Initializing database...")
        logger.info(f"Database URL: {settings.NEON_DB_URL.split('@')[1] if '@' in settings.NEON_DB_URL else 'configured'}")

        # Test database connection
        with engine.connect() as conn:
            logger.info("✓ Database connection successful")

        # Create tables
        init_db()
        logger.info("✓ Database tables created successfully")

        logger.info("Database initialization complete!")

    except Exception as e:
        logger.error(f"✗ Database initialization failed: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
