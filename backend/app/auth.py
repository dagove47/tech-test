import os
import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from passlib.context import CryptContext
from dotenv import load_dotenv

load_dotenv()

# --- Configuration ---
SECRET_KEY = os.getenv("SECRET_KEY", "mysecretkey")
ALGORITHM = "HS256"
DEFAULT_USERNAME = os.getenv("DEFAULT_USERNAME", "admin")
DEFAULT_PASSWORD = os.getenv("DEFAULT_PASSWORD", "admin123")

# Password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
# Simple HTTP Bearer scheme for token validation
security = HTTPBearer()

def get_password_hash(password: str):
    """
    Generates a bcrypt hash for the given password.
    """
    return pwd_context.hash(password[:72])

def verify_password(plain_password, hashed_password):
    """
    Verifies that a plain password matches the stored hash.
    """
    return pwd_context.verify(plain_password[:72], hashed_password)

def create_access_token(data: dict, expires_delta: timedelta = timedelta(hours=2)):
    """
    Creates a signed JWT access token.
    """
    to_encode = data.copy()
    to_encode.update({"exp": datetime.utcnow() + expires_delta})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def decode_access_token(token: str):
    """
    Decodes and validates a JWT access token.
    """
    try:
        return jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    """
    Dependency that extracts and validates the current user from the Authorization header.
    """
    token = credentials.credentials
    payload = decode_access_token(token)
    return payload.get("sub")

# Default credentials hash for demo use
hashed_default_password = get_password_hash(DEFAULT_PASSWORD)

def authenticate_user(username: str, password: str):
    """
    Validates a user's credentials against default admin credentials.
    """
    if username == DEFAULT_USERNAME and verify_password(password, hashed_default_password):
        return True
    return False
