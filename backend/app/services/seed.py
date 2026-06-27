import asyncio
from ..database import engine, Base, SessionLocal
from ..models import TicketPriority
from ..services.user_service import create_user
from ..services.ticket_service import create_ticket
from ..models import UserRole


async def seed():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with SessionLocal() as db:
        admin = await create_user(db, name= "Admin", email="admin@example.com", password="admin123", role=UserRole.ADMIN.value)
        agent = await create_user(db, name="Agent", email="agent@example.com", password="agent123", role=UserRole.AGENT.value)
        user = await create_user(db, name="User", email="user@example.com", password="user123", role=UserRole.USER.value)

        await create_ticket(
            db,
            title="Example ticket",
            description="Cannot log in to system",
            priority=TicketPriority.HIGH.value,
            user_id=user.id,
            assigned_agent_id=agent.id,
        )

if __name__ == "__main__":
    asyncio.run(seed())
