from fastapi import APIRouter, Depends

from app.middleware.auth_middleware import get_current_user
from app.models.user_model import UserPublic

router = APIRouter(prefix="/api/v1/users", tags=["Users"])


@router.get("/profile", response_model=UserPublic)
async def get_profile(current_user: UserPublic = Depends(get_current_user)):
    """Example protected route. Requires a valid access token.
    Full profile management arrives in a later module — this confirms
    the protected-route pattern works end-to-end for Module 1."""
    return current_user
