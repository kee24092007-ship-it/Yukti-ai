from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.ai.judge0_service import create_problem, run_code, submit_code

router = APIRouter()

class RunPayload(BaseModel):
    language: str
    source_code: str
    stdin: str | None = ''

class SubmitPayload(BaseModel):
    language: str
    source_code: str
    stdin: str | None = ''
    expected_output: str

@router.get('/coding/problems')
def list_problems():
    problems = create_problem()
    return problems

@router.post('/coding/run')
def run_solution(payload: RunPayload):
    result = run_code(payload.language, payload.source_code, payload.stdin)
    if result.get('error'):
        raise HTTPException(status_code=500, detail=result['error'])
    return result

@router.post('/coding/submit')
def submit_solution(payload: SubmitPayload):
    result = submit_code(payload.language, payload.source_code, payload.stdin, payload.expected_output)
    if result.get('error'):
        raise HTTPException(status_code=500, detail=result['error'])
    return result
