from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from fastapi_pagination import Params, Page
from ..schemas.ticket import TicketCreate, TicketResponse, TicketUpdate, TicketDetailed
from ..schemas.comment import CommentCreate, CommentResponse
from ..services import ticket_service, comment_service
from ..core.dependencies import get_db, get_current_user, require_role
from ..models import UserRole

router = APIRouter(prefix="/tickets", tags=["tickets"])


@router.post("", response_model=TicketResponse)
async def create_ticket(payload: TicketCreate, db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    ticket = await ticket_service.create_ticket(db, user_id=current_user.id, **payload.model_dump())
    return ticket


@router.get("", response_model=Page[TicketResponse])
async def list_tickets(params: Params = Depends(), db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    filters = {}
    if current_user.role == UserRole.USER.value:
        filters["user_id"] = current_user.id
    elif current_user.role == UserRole.AGENT.value:
        filters["assigned_agent_id"] = current_user.id
    return await ticket_service.list_tickets(db, params, **filters)


@router.get("/{ticket_id}", response_model=TicketDetailed)
async def get_ticket(ticket_id: int, db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    ticket = await ticket_service.get_ticket(db, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    if current_user.role == UserRole.USER.value and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")
    return ticket


@router.patch("/{ticket_id}", response_model=TicketResponse)
async def update_ticket(ticket_id: int, payload: TicketUpdate, db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    ticket = await ticket_service.get_ticket(db, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    if current_user.role == UserRole.USER.value and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")
    updated = await ticket_service.update_ticket(db, ticket, **payload.model_dump(exclude_unset=True))
    return updated


@router.post("/{ticket_id}/comments", response_model=CommentResponse)
async def add_comment(ticket_id: int, payload: CommentCreate, db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    ticket = await ticket_service.get_ticket(db, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    if current_user.role == UserRole.USER.value and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")
    return await comment_service.add_comment(db, ticket_id=ticket_id, user_id=current_user.id, message=payload.message)


@router.get("/{ticket_id}/comments", response_model=list[CommentResponse])
async def get_comments(ticket_id: int, db: AsyncSession = Depends(get_db), current_user=Depends(get_current_user)):
    ticket = await ticket_service.get_ticket(db, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    if current_user.role == UserRole.USER.value and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")
    return await comment_service.get_comments(db, ticket_id)


@router.patch("/{ticket_id}/assign", response_model=TicketResponse, dependencies=[Depends(require_role(UserRole.ADMIN.value))])
async def assign_ticket(ticket_id: int, agent_id: int, db: AsyncSession = Depends(get_db)):
    ticket = await ticket_service.get_ticket(db, ticket_id)
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")
    updated = await ticket_service.assign_ticket(db, ticket, agent_id)
    return updated
