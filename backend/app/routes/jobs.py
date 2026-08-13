from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.utils.supabase_client import supabase

router = APIRouter()

class JobCreate(BaseModel):
    title: str
    department: str
    location: str
    experience: str
    required_skills: list[str]
    optional_skills: list[str]
    description: str

@router.post('/jobs')
def create_job(job: JobCreate):
    response = supabase.table('jobs').insert([{**job.dict()}]).execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to create job')
    return response.data

@router.get('/jobs')
def list_jobs():
    response = supabase.table('jobs').select('*').execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to retrieve jobs')
    return response.data
