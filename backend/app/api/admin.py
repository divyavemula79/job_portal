from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func, delete
from typing import List
from datetime import datetime, timedelta
from app.database import get_db
from app.models.user import User, UserProfile
from app.models.job import Job
from app.models.application import Application
from app.api.deps import get_current_admin_user
from app.models.user import User as CurrentUser

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/analytics")
async def get_analytics(
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    # Total users
    users_result = await db.execute(select(func.count(User.id)))
    total_users = users_result.scalar()
    
    # Total jobs
    jobs_result = await db.execute(select(func.count(Job.id)))
    total_jobs = jobs_result.scalar()
    
    # Total applications
    applications_result = await db.execute(select(func.count(Application.id)))
    total_applications = applications_result.scalar()
    
    # Active jobs
    active_jobs_result = await db.execute(
        select(func.count(Job.id)).where(Job.status == "active")
    )
    active_jobs = active_jobs_result.scalar()
    
    # User growth (last 30 days)
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    new_users_result = await db.execute(
        select(func.count(User.id)).where(User.created_at >= thirty_days_ago)
    )
    new_users = new_users_result.scalar()
    
    # Job postings trend (last 30 days)
    new_jobs_result = await db.execute(
        select(func.count(Job.id)).where(Job.created_at >= thirty_days_ago)
    )
    new_jobs = new_jobs_result.scalar()
    
    return {
        "total_users": total_users,
        "total_jobs": total_jobs,
        "total_applications": total_applications,
        "active_jobs": active_jobs,
        "new_users_last_30_days": new_users,
        "new_jobs_last_30_days": new_jobs
    }


@router.get("/users")
async def get_all_users(
    skip: int = 0,
    limit: int = 50,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).offset(skip).limit(limit))
    users = result.scalars().all()
    return users


@router.get("/users/{user_id}")
async def get_user_details(
    user_id: int,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    return user


@router.put("/users/{user_id}/role")
async def update_user_role(
    user_id: int,
    role: str,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(User).where(User.id == user_id))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.role = role
    await db.commit()
    
    return {"message": "User role updated successfully"}


@router.get("/jobs")
async def get_all_jobs(
    skip: int = 0,
    limit: int = 50,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Job).offset(skip).limit(limit))
    jobs = result.scalars().all()
    return jobs


@router.put("/jobs/{job_id}/status")
async def update_job_status(
    job_id: int,
    status: str,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Job).where(Job.id == job_id))
    job = result.scalar_one_or_none()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    job.status = status
    await db.commit()
    
    return {"message": "Job status updated successfully"}


@router.get("/applications")
async def get_all_applications(
    skip: int = 0,
    limit: int = 50,
    current_user: CurrentUser = Depends(get_current_admin_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Application).offset(skip).limit(limit))
    applications = result.scalars().all()
    return applications
