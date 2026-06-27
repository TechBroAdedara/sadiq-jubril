from pydantic import BaseModel, ConfigDict, EmailStr

from ..models.user import UserRole


class UserBase(BaseModel):
    name: str
    email: EmailStr


class UserCreate(UserBase):
    password: str
    role: UserRole = UserRole.USER


class UserResponse(UserBase):
    id: int
    role: str

    model_config = ConfigDict(from_attributes=True)


class UserPublic(UserResponse):
    pass


class UserUpdateRole(BaseModel):
    role: UserRole

