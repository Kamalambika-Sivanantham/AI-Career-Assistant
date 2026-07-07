from datetime import datetime

from pydantic import BaseModel


class RefreshTokenInDB(BaseModel):
    user_id: str
    token_hash: str
    expires_at: datetime
    created_at: datetime
    revoked: bool = False


class PasswordResetTokenInDB(BaseModel):
    user_id: str
    token_hash: str
    expires_at: datetime
    created_at: datetime
    used: bool = False
