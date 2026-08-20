from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


class JobCreate(BaseModel):
    title: str
    company: str
    location: str
    job_type: str
    description: str
    requirements: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    skills_required: Optional[List[str]] = None
    experience_level: Optional[str] = None


class JobUpdate(BaseModel):
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    job_type: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    skills_required: Optional[List[str]] = None
    experience_level: Optional[str] = None
    status: Optional[str] = None


class JobResponse(BaseModel):
    id: int
    title: str
    company: str
    location: str
    job_type: str
    description: str
    requirements: Optional[str]
    salary_min: Optional[int]
    salary_max: Optional[int]
    skills_required: Optional[List[str]]
    experience_level: Optional[str]
    status: str
    posted_by: Optional[int]
    created_at: datetime

    class Config:
        from_attributes = True
