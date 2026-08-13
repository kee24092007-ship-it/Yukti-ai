from fastapi import APIRouter, HTTPException
from app.utils.supabase_client import supabase

router = APIRouter()

@router.get('/reports/{interview_id}')
def get_report(interview_id: int):
    response = supabase.table('interview_reports').select('*').eq('interview_id', interview_id).single().execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to fetch report')
    if not response.data:
        raise HTTPException(status_code=404, detail='Report not found')
    return response.data
