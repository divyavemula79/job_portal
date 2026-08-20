from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime


class ResumeUploadResponse(BaseModel):
    id: int
    user_id: int
    file_name: str
    file_path: str
    file_size: Optional[int]
    uploaded_at: datetime

    class Config:
        from_attributes = True


class ResumeParsedData(BaseModel):
    personal_info: Optional[Dict[str, Any]] = None
    skills: Optional[list] = None
    education: Optional[list] = None
    experience: Optional[list] = None
    projects: Optional[list] = None
