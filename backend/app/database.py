from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base
from sqlalchemy.orm import sessionmaker
import os

# Database connection URL (defaults to local SQLite)
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./estimates.db")

# SQLAlchemy engine configuration
engine = create_engine(
    DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {}
)

# Factory for creating database sessions
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def get_db():
    """
    Dependency that provides a database session.
    Yields:
        Session: SQLAlchemy database session for request lifecycle.
    Ensures:
        The session is closed after the request completes, even if an exception occurs.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
