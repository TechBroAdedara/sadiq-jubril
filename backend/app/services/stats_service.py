from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession
from ..models import Ticket, User, TicketStatus


async def get_admin_stats(db: AsyncSession):
    total_tickets = await db.scalar(select(func.count(Ticket.id)))
    open_tickets = await db.scalar(select(func.count(Ticket.id)).where(Ticket.status == TicketStatus.OPEN.value))
    in_progress = await db.scalar(select(func.count(Ticket.id)).where(Ticket.status == TicketStatus.IN_PROGRESS.value))
    resolved = await db.scalar(select(func.count(Ticket.id)).where(Ticket.status == TicketStatus.RESOLVED.value))
    closed = await db.scalar(select(func.count(Ticket.id)).where(Ticket.status == TicketStatus.CLOSED.value))
    agents = await db.scalar(select(func.count(User.id)).where(User.role ==  "agent"))

    return {
        "total_tickets": total_tickets or 0,
        "open": open_tickets or 0,
        "in_progress": in_progress or 0,
        "resolved": resolved or 0,
        "closed": closed or 0,
        "agents": agents or 0,
    }
