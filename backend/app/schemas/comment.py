from datetime import datetime
from pydantic import BaseModel, ConfigDict
from typing import Optional


class CommentCreate(BaseModel):
    message: str


class CommentResponse(BaseModel):
    id: int
    ticket_id: int
    user_id: int
    message: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
