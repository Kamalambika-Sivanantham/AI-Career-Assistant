from datetime import datetime, timezone, timedelta

from fastapi import HTTPException, status

from app.core.config import settings
from app.core.security import (
    hash_password,
    verify_password,
    create_access_token,
    create_refresh_token,
    decode_refresh_token,
    hash_token,
    generate_secure_token,
)
from app.models.user_model import UserRegisterRequest, UserLoginRequest, UserPublic
from app.repositories.user_repository import user_repository
from app.repositories.token_repository import token_repository
from app.services.email_service import send_password_reset_email


def _serialize_user(user_doc: dict) -> UserPublic:
    return UserPublic(
        id=str(user_doc["_id"]),
        full_name=user_doc["full_name"],
        email=user_doc["email"],
        role=user_doc.get("role", "user"),
        status=user_doc.get("status", "active"),
        is_verified=user_doc.get("is_verified", False),
        avatar_url=user_doc.get("avatar_url"),
        created_at=user_doc["created_at"],
    )


class AuthService:
    async def register(self, payload: UserRegisterRequest) -> UserPublic:
        existing = await user_repository.find_by_email(payload.email)
        if existing:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="An account with this email already exists.",
            )

        now = datetime.now(timezone.utc)
        user_doc = {
            "full_name": payload.full_name,
            "email": payload.email.lower().strip(),
            "password_hash": hash_password(payload.password),
            "role": "user",
            "status": "active",
            "is_verified": False,
            "avatar_url": None,
            "auth_provider": "local",
            "created_at": now,
            "updated_at": now,
            "last_login": None,
        }
        created = await user_repository.create(user_doc)
        return _serialize_user(created)

    async def login(self, payload: UserLoginRequest) -> tuple[UserPublic, str, str]:
        user_doc = await user_repository.find_by_email(payload.email)
        if not user_doc or not verify_password(payload.password, user_doc["password_hash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password.",
            )

        if user_doc.get("status") == "suspended":
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="This account has been suspended.",
            )

        user_id = str(user_doc["_id"])
        access_token = create_access_token(subject=user_id, extra_claims={"role": user_doc.get("role", "user")})
        refresh_token, refresh_expiry = create_refresh_token(subject=user_id)

        await token_repository.store_refresh_token(user_id, hash_token(refresh_token), refresh_expiry)
        await user_repository.update_last_login(user_id)

        return _serialize_user(user_doc), access_token, refresh_token

    async def refresh_access_token(self, refresh_token: str) -> tuple[str, UserPublic]:
        try:
            payload = decode_refresh_token(refresh_token)
        except Exception:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired refresh token.")

        token_hash = hash_token(refresh_token)
        stored = await token_repository.find_valid_refresh_token(token_hash)
        if not stored:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Refresh token revoked or expired.")

        user_id = payload["sub"]
        user_doc = await user_repository.find_by_id(user_id)
        if not user_doc:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User no longer exists.")

        new_access_token = create_access_token(subject=user_id, extra_claims={"role": user_doc.get("role", "user")})
        return new_access_token, _serialize_user(user_doc)

    async def logout(self, refresh_token: str) -> None:
        await token_repository.revoke_refresh_token(hash_token(refresh_token))

    async def forgot_password(self, email: str) -> None:
        user_doc = await user_repository.find_by_email(email)
        # Always behave the same way whether or not the account exists, to avoid leaking
        # which emails are registered.
        if not user_doc:
            return

        raw_token = generate_secure_token()
        expires_at = datetime.now(timezone.utc) + timedelta(minutes=settings.RESET_TOKEN_EXPIRE_MINUTES)
        await token_repository.store_reset_token(str(user_doc["_id"]), hash_token(raw_token), expires_at)

        reset_link = f"{settings.FRONTEND_URL}/reset-password?token={raw_token}"
        await send_password_reset_email(user_doc["email"], user_doc["full_name"], reset_link)

    async def reset_password(self, raw_token: str, new_password: str) -> None:
        token_hash = hash_token(raw_token)
        stored = await token_repository.find_valid_reset_token(token_hash)
        if not stored:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="This reset link is invalid or has expired.",
            )

        await user_repository.update_password(stored["user_id"], hash_password(new_password))
        await token_repository.mark_reset_token_used(token_hash)
        await token_repository.revoke_all_for_user(stored["user_id"])


auth_service = AuthService()
