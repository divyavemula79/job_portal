import json
import os
from typing import Dict, Any, Optional
from openai import AsyncOpenAI
from app.config import settings

client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)


async def parse_resume(text: str) -> Dict[str, Any]:
    """Parse resume text using OpenAI API"""
    prompt = """
    Parse the following resume text and extract structured information in JSON format.
    Return the following fields:
    - personal_info: name, email, phone, location
    - skills: list of skills with proficiency levels
    - education: list of education entries (institution, degree, field_of_study, start_date, end_date, gpa)
    - experience: list of work experience entries (company, position, start_date, end_date, description)
    - projects: list of projects (name, description, technologies)
    
    Resume text:
    {text}
    
    Return only valid JSON.
    """
    
    try:
        response = await client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a resume parser. Extract structured information from resumes."},
                {"role": "user", "content": prompt.format(text=text)}
            ],
            temperature=0.3
        )
        
        parsed_text = response.choices[0].message.content
        return json.loads(parsed_text)
    except Exception as e:
        print(f"Error parsing resume: {e}")
        return {"error": str(e)}


async def generate_embedding(text: str) -> Optional[list]:
    """Generate embedding for text using OpenAI API"""
    try:
        response = await client.embeddings.create(
            model="text-embedding-ada-002",
            input=text
        )
        return response.data[0].embedding
    except Exception as e:
        print(f"Error generating embedding: {e}")
        return None


async def match_resume_to_jobs(resume_text: str, job_descriptions: list) -> list:
    """Match resume to jobs using AI"""
    prompt = """
    Given a resume and job descriptions, score each job's match (0-100) and provide reasoning.
    
    Resume:
    {resume}
    
    Job Descriptions:
    {jobs}
    
    Return JSON with job_id, match_score, and reasoning for each job.
    """
    
    jobs_text = "\n\n".join([f"Job {i+1}: {job}" for i, job in enumerate(job_descriptions)])
    
    try:
        response = await client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are a job matching assistant. Score job matches based on resume."},
                {"role": "user", "content": prompt.format(resume=resume_text, jobs=jobs_text)}
            ],
            temperature=0.3
        )
        
        result = response.choices[0].message.content
        return json.loads(result)
    except Exception as e:
        print(f"Error matching jobs: {e}")
        return []
