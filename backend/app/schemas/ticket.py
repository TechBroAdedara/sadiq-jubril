from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict
from ..schemas.user import UserPublic


class TicketBase(BaseModel):
    title: str
    description: str
    priority: str =  "MEDIUM"
    category_id: Optional[int] = None


class TicketCreate(TicketBase):
    pass


class TicketUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[str] = None
    status: Optional[str] = None
    category_id: Optional[int] = None


class TicketResponse(TicketBase):
    id: int
    status: str
    user_id: int
    assigned_agent_id: Optional[int]
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class TicketDetailed(TicketResponse):
    user: Optional[UserPublic]
    assigned_agent: Optional[UserPublic]
