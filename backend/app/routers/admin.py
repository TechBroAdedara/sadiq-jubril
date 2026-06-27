from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from ..core.dependencies import get_db, require_role
from ..services import stats_service, user_service
from ..schemas.user import UserUpdateRole, UserResponse
from ..models import UserRole

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(require_role(UserRole.ADMIN.value))])


@router.get("/stats")
async def get_stats(db: AsyncSession = Depends(get_db)):
    return await stats_service.get_admin_stats(db)


@router.get("/users", response_model=list[UserResponse])
async def list_users(role: str | None = Query(None), db: AsyncSession = Depends(get_db)):
    return await user_service.list_users(db, role)


@router.patch("/users/{user_id}", response_model=UserResponse)
async def update_user_role(user_id: int, payload: UserUpdateRole, db: AsyncSession = Depends(get_db)):
    user = await user_service.set_user_role(db, user_id, payload.role)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
