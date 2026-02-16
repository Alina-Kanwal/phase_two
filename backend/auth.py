from fastapi import Depends, Header
from typing import Optional
import jwt
from config import settings
from exceptions import UnauthorizedException


def get_current_user(authorization: Optional[str] = Header(None)) -> str:
    """
    FastAPI dependency that extracts and verifies JWT token from Authorization header.
    Returns the authenticated user_id.

    Raises:
        UnauthorizedException: If token is missing, invalid, or expired
    """
    if not authorization:
        raise UnauthorizedException("Authorization header missing")

    # Extract token from "Bearer <token>" format
    parts = authorization.split()
    if len(parts) != 2 or parts[0].lower() != "bearer":
        raise UnauthorizedException("Invalid authorization header format")

    token = parts[1]

    try:
        # Verify and decode JWT token
        payload = jwt.decode(
            token,
            settings.BETTER_AUTH_SECRET,
            algorithms=[settings.JWT_ALGORITHM]
        )

        # Extract user_id from token claims (try both 'user_id' and 'sub')
        user_id = payload.get("user_id") or payload.get("sub")

        if not user_id:
            raise UnauthorizedException("Token missing user_id claim")

        return user_id

    except jwt.ExpiredSignatureError:
        raise UnauthorizedException("Token has expired")
    except jwt.InvalidTokenError:
        raise UnauthorizedException("Invalid token")
    except Exception:
        raise UnauthorizedException("Token verification failed")
