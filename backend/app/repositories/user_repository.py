from datetime import datetime, timezone

from bson import ObjectId
from bson.errors import InvalidId

from app.core.database import get_database


class UserRepository:
    def __init__(self):
        self.collection_name = "users"

    @property
    def collection(self):
        return get_database()[self.collection_name]

    async def find_by_email(self, email: str) -> dict | None:
        return await self.collection.find_one({"email": email.lower().strip()})

    async def find_by_id(self, user_id: str) -> dict | None:
        try:
            oid = ObjectId(user_id)
        except InvalidId:
            return None
        return await self.collection.find_one({"_id": oid})

    async def create(self, user_data: dict) -> dict:
        user_data["email"] = user_data["email"].lower().strip()
        result = await self.collection.insert_one(user_data)
        return await self.collection.find_one({"_id": result.inserted_id})

    async def update_last_login(self, user_id: str) -> None:
        await self.collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"last_login": datetime.now(timezone.utc)}},
        )

    async def update_password(self, user_id: str, new_password_hash: str) -> None:
        await self.collection.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"password_hash": new_password_hash, "updated_at": datetime.now(timezone.utc)}},
        )


user_repository = UserRepository()
