import os
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ai.gemini_service import analyze_resume, generate_question, evaluate_answer, generate_followup, generate_report

router = APIRouter()

class AnalyzePayload(BaseModel):
    resume_text: str
    target_role: str

class QuestionPayload(BaseModel):
    context: str

class EvaluatePayload(BaseModel):
    answer_text: str

@router.post('/ai/analyze-resume')
def api_analyze_resume(payload: AnalyzePayload):
    return analyze_resume(payload.resume_text, payload.target_role)

@router.post('/ai/generate-questions')
def api_generate_questions(payload: QuestionPayload):
    return {'question': generate_question(payload.context)}

@router.post('/ai/evaluate-answer')
def api_evaluate_answer(payload: EvaluatePayload):
    return evaluate_answer(payload.answer_text)

@router.post('/ai/generate-followup')
def api_generate_followup(payload: EvaluatePayload):
    return generate_followup(payload.answer_text)

@router.post('/ai/generate-report')
def api_generate_report(payload: BaseModel):
    return generate_report(payload.dict())
