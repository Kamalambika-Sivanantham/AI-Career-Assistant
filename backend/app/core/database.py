import logging

from motor.motor_asyncio import AsyncIOMotorClient

from app.core.config import settings

logger = logging.getLogger("app.database")


class Database:
    """Holds the single Motor client / database instance for the app's lifetime."""

    client: AsyncIOMotorClient | None = None
    db = None


db_instance = Database()


async def connect_to_mongo() -> None:
    """Create the Motor client and verify connectivity. Called on FastAPI startup."""
    logger.info("Connecting to MongoDB Atlas...")
    db_instance.client = AsyncIOMotorClient(settings.MONGODB_URI)
    db_instance.db = db_instance.client[settings.MONGODB_DB_NAME]

    # Verify the connection immediately so startup fails fast if misconfigured.
    await db_instance.client.admin.command("ping")

    await create_indexes()
    logger.info("MongoDB Atlas connection established: db=%s", settings.MONGODB_DB_NAME)


async def close_mongo_connection() -> None:
    """Close the Motor client. Called on FastAPI shutdown."""
    if db_instance.client:
        db_instance.client.close()
        logger.info("MongoDB connection closed.")


async def create_indexes() -> None:
    """Ensure required indexes exist. Safe to run on every startup (idempotent)."""
    users = db_instance.db["users"]
    await users.create_index("email", unique=True)

    refresh_tokens = db_instance.db["refresh_tokens"]
    await refresh_tokens.create_index("token_hash", unique=True)
    await refresh_tokens.create_index("user_id")
    await refresh_tokens.create_index("expires_at", expireAfterSeconds=0)

    reset_tokens = db_instance.db["password_reset_tokens"]
    await reset_tokens.create_index("token_hash", unique=True)
    await reset_tokens.create_index("expires_at", expireAfterSeconds=0)


def get_database():
    """Dependency-friendly accessor for the active database instance."""
    return db_instance.db
