from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from typing import List
from app.database import get_db
from app.models.saved_job import SavedJob
from app.models.job import Job
from app.schemas.job import JobResponse
from app.api.deps import get_current_user
from app.models.user import User

router = APIRouter(prefix="/api/saved-jobs", tags=["saved-jobs"])


@router.get("", response_model=List[JobResponse])
async def get_saved_jobs(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Job)
        .join(SavedJob)
        .where(SavedJob.user_id == current_user.id)
    )
    jobs = result.scalars().all()
    return jobs


@router.post("/{job_id}")
async def save_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    # Check if job exists
    job_result = await db.execute(select(Job).where(Job.id == job_id))
    job = job_result.scalar_one_or_none()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Check if already saved
    existing_result = await db.execute(
        select(SavedJob).where(
            SavedJob.user_id == current_user.id,
            SavedJob.job_id == job_id
        )
    )
    if existing_result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Job already saved")
    
    saved_job = SavedJob(user_id=current_user.id, job_id=job_id)
    db.add(saved_job)
    await db.commit()
    
    return {"message": "Job saved successfully"}


@router.delete("/{job_id}")
async def unsave_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(SavedJob).where(
            SavedJob.user_id == current_user.id,
            SavedJob.job_id == job_id
        )
    )
    saved_job = result.scalar_one_or_none()
    
    if not saved_job:
        raise HTTPException(status_code=404, detail="Saved job not found")
    
    await db.execute(delete(SavedJob).where(SavedJob.id == saved_job.id))
    await db.commit()
    
    return {"message": "Job removed from saved"}
