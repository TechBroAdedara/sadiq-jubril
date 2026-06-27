from typing import Optional
from sqlalchemy import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi_pagination.ext.sqlalchemy import paginate
from fastapi_pagination import Params
from ..models import Ticket, TicketStatus, TicketPriority


async def create_ticket(db: AsyncSession, **kwargs):
    ticket = Ticket(**kwargs)
    db.add(ticket)
    await db.commit()
    await db.refresh(ticket)
    return ticket


async def list_tickets(db: AsyncSession, params: Params, user_id: Optional[int] = None, assigned_agent_id: Optional[int] = None):
    query = select(Ticket)
    if user_id:
        query = query.where(Ticket.user_id == user_id)
    if assigned_agent_id:
        query = query.where(Ticket.assigned_agent_id == assigned_agent_id)
    return await paginate(db, query, params)


async def get_ticket(db: AsyncSession, ticket_id: int):
    result = await db.execute(
        select(Ticket)
        .where(Ticket.id == ticket_id)
        .options(
            selectinload(Ticket.user),
            selectinload(Ticket.assigned_agent),
        )
    )
    return result.scalar_one_or_none()


async def update_ticket(db: AsyncSession, ticket: Ticket, **kwargs):
    for key, value in kwargs.items():
        if value is not None:
            setattr(ticket, key, value)
    await db.commit()
    await db.refresh(ticket)
    return ticket


async def assign_ticket(db: AsyncSession, ticket: Ticket, agent_id: int):
    ticket.assigned_agent_id = agent_id
    ticket.status = TicketStatus.IN_PROGRESS.value
    await db.commit()
    await db.refresh(ticket)
    return ticket
