from datetime import datetime, timezone

from bson import ObjectId

from app.core.database import get_database


class TokenRepository:
    def __init__(self):
        self.refresh_collection_name = "refresh_tokens"
        self.reset_collection_name = "password_reset_tokens"

    @property
    def refresh_collection(self):
        return get_database()[self.refresh_collection_name]

    @property
    def reset_collection(self):
        return get_database()[self.reset_collection_name]

    # --- Refresh tokens -----------------------------------------------

    async def store_refresh_token(self, user_id: str, token_hash: str, expires_at: datetime) -> None:
        await self.refresh_collection.insert_one(
            {
                "user_id": user_id,
                "token_hash": token_hash,
                "expires_at": expires_at,
                "created_at": datetime.now(timezone.utc),
                "revoked": False,
            }
        )

    async def find_valid_refresh_token(self, token_hash: str) -> dict | None:
        return await self.refresh_collection.find_one(
            {"token_hash": token_hash, "revoked": False, "expires_at": {"$gt": datetime.now(timezone.utc)}}
        )

    async def revoke_refresh_token(self, token_hash: str) -> None:
        await self.refresh_collection.update_one({"token_hash": token_hash}, {"$set": {"revoked": True}})

    async def revoke_all_for_user(self, user_id: str) -> None:
        await self.refresh_collection.update_many({"user_id": user_id}, {"$set": {"revoked": True}})

    # --- Password reset tokens -----------------------------------------

    async def store_reset_token(self, user_id: str, token_hash: str, expires_at: datetime) -> None:
        await self.reset_collection.insert_one(
            {
                "user_id": user_id,
                "token_hash": token_hash,
                "expires_at": expires_at,
                "created_at": datetime.now(timezone.utc),
                "used": False,
            }
        )

    async def find_valid_reset_token(self, token_hash: str) -> dict | None:
        return await self.reset_collection.find_one(
            {"token_hash": token_hash, "used": False, "expires_at": {"$gt": datetime.now(timezone.utc)}}
        )

    async def mark_reset_token_used(self, token_hash: str) -> None:
        await self.reset_collection.update_one({"token_hash": token_hash}, {"$set": {"used": True}})


token_repository = TokenRepository()
