from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.utils.supabase_client import supabase
from app.ai.gemini_service import generate_question, evaluate_answer, generate_followup, generate_report

router = APIRouter()

class InterviewStart(BaseModel):
    candidate_id: str
    target_role: str
    experience: str
    interview_type: str
    difficulty: str
    duration_minutes: int
    question_count: int
    sections: list[str]

class InterviewAnswer(BaseModel):
    interview_id: int
    question_id: int
    answer_text: str

@router.post('/interviews')
def create_interview(payload: InterviewStart):
    response = supabase.table('interviews').insert([{**payload.dict(), 'status': 'pending'}]).execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to create interview')
    return response.data

@router.post('/interviews/{interview_id}/start')
def start_interview(interview_id: int):
    response = supabase.table('interviews').update({'status': 'active'}).eq('id', interview_id).execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to start interview')
    question = generate_question({'context': 'start interview'})
    return {'interview': response.data, 'question': question}

@router.post('/interviews/{interview_id}/answer')
def answer_interview(interview_id: int, payload: InterviewAnswer):
    response = supabase.table('answers').insert([{**payload.dict()}]).execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to save answer')
    ai_result = evaluate_answer(payload.answer_text)
    followup = generate_followup(payload.answer_text)
    return {'evaluation': ai_result, 'followup': followup}

@router.post('/interviews/{interview_id}/complete')
def complete_interview(interview_id: int):
    report = generate_report(interview_id)
    response = supabase.table('interviews').update({'status': 'completed'}).eq('id', interview_id).execute()
    if response.error:
        raise HTTPException(status_code=500, detail='Failed to complete interview')
    return {'report': report}
