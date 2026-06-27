from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from ..models import Comment


async def add_comment(db: AsyncSession, ticket_id: int, user_id: int, message: str):
    comment = Comment(ticket_id=ticket_id, user_id=user_id, message=message)
    db.add(comment)
    await db.commit()
    await db.refresh(comment)
    return comment


async def get_comments(db: AsyncSession, ticket_id: int):
    result = await db.execute(select(Comment).where(Comment.ticket_id == ticket_id).order_by(Comment.created_at))
    return result.scalars().all()
