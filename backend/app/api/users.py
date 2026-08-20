from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, delete
from typing import List
from app.database import get_db
from app.models.user import User, UserProfile, Skill, Education, Experience
from app.schemas.user import UserResponse, UserProfileUpdate, SkillCreate, EducationCreate, ExperienceCreate
from app.api.deps import get_current_user

router = APIRouter(prefix="/api/users", tags=["users"])


@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    return current_user


@router.put("/me/profile")
async def update_profile(
    profile_data: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(UserProfile).where(UserProfile.user_id == current_user.id))
    profile = result.scalar_one_or_none()
    
    if profile:
        if profile_data.phone is not None:
            profile.phone = profile_data.phone
        if profile_data.location is not None:
            profile.location = profile_data.location
        if profile_data.bio is not None:
            profile.bio = profile_data.bio
        if profile_data.linkedin_url is not None:
            profile.linkedin_url = profile_data.linkedin_url
        if profile_data.github_url is not None:
            profile.github_url = profile_data.github_url
    else:
        profile = UserProfile(
            user_id=current_user.id,
            phone=profile_data.phone,
            location=profile_data.location,
            bio=profile_data.bio,
            linkedin_url=profile_data.linkedin_url,
            github_url=profile_data.github_url
        )
        db.add(profile)
    
    await db.commit()
    return {"message": "Profile updated successfully"}


@router.post("/me/skills")
async def add_skill(
    skill_data: SkillCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    skill = Skill(
        user_id=current_user.id,
        skill_name=skill_data.skill_name,
        proficiency_level=skill_data.proficiency_level
    )
    db.add(skill)
    await db.commit()
    await db.refresh(skill)
    return skill


@router.get("/me/skills")
async def get_skills(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Skill).where(Skill.user_id == current_user.id))
    skills = result.scalars().all()
    return skills


@router.delete("/me/skills/{skill_id}")
async def delete_skill(
    skill_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Skill).where(Skill.id == skill_id, Skill.user_id == current_user.id)
    )
    skill = result.scalar_one_or_none()
    
    if not skill:
        raise HTTPException(status_code=404, detail="Skill not found")
    
    await db.execute(delete(Skill).where(Skill.id == skill_id))
    await db.commit()
    return {"message": "Skill deleted successfully"}


@router.post("/me/education")
async def add_education(
    education_data: EducationCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    education = Education(
        user_id=current_user.id,
        institution=education_data.institution,
        degree=education_data.degree,
        field_of_study=education_data.field_of_study,
        start_date=education_data.start_date,
        end_date=education_data.end_date,
        gpa=education_data.gpa
    )
    db.add(education)
    await db.commit()
    await db.refresh(education)
    return education


@router.get("/me/education")
async def get_education(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Education).where(Education.user_id == current_user.id))
    education = result.scalars().all()
    return education


@router.post("/me/experience")
async def add_experience(
    experience_data: ExperienceCreate,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    experience = Experience(
        user_id=current_user.id,
        company=experience_data.company,
        position=experience_data.position,
        start_date=experience_data.start_date,
        end_date=experience_data.end_date,
        description=experience_data.description
    )
    db.add(experience)
    await db.commit()
    await db.refresh(experience)
    return experience


@router.get("/me/experience")
async def get_experience(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Experience).where(Experience.user_id == current_user.id))
    experience = result.scalars().all()
    return experience
