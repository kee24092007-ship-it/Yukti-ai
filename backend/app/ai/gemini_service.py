import os
import requests

GEMINI_API_KEY = os.getenv('GEMINI_API_KEY')
GEMINI_API_URL = os.getenv('GEMINI_API_URL', 'https://api.openai.com/v1/chat/completions')
HEADERS = {
    'Authorization': f'Bearer {GEMINI_API_KEY}',
    'Content-Type': 'application/json',
}

SYSTEM_PROMPT = "You are YUKTI AI, a professional interview coach and evaluator."

def _call_gemini(messages: list[dict], max_tokens=400):
    response = requests.post(GEMINI_API_URL, json={
        'model': 'gpt-4o-mini',
        'messages': messages,
        'temperature': 0.6,
        'max_tokens': max_tokens,
    }, headers=HEADERS)
    response.raise_for_status()
    data = response.json()
    return data['choices'][0]['message']['content']

def analyze_resume(resume_text: str, target_role: str):
    prompt = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': f'Analyze this resume text for the role {target_role}. Provide skills, strengths, weaknesses, and recommended preparation steps. Resume text:\n{resume_text}'},
    ]
    content = _call_gemini(prompt)
    return {'analysis': content}

def generate_question(context: str):
    prompt = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': f'Generate a single interview question based on the context: {context}. Include type and difficulty in one sentence.'},
    ]
    return _call_gemini(prompt)

def evaluate_answer(answer_text: str):
    prompt = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': f'Evaluate this answer and provide a score from 1-10, strengths, and improvement areas. Answer:\n{answer_text}'},
    ]
    return _call_gemini(prompt)

def generate_followup(answer_text: str):
    prompt = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': f'Based on the candidate answer, generate a relevant follow-up question that digs deeper into the topic. Answer:\n{answer_text}'},
    ]
    return _call_gemini(prompt)

def generate_report(interview_id: int):
    prompt = [
        {'role': 'system', 'content': SYSTEM_PROMPT},
        {'role': 'user', 'content': f'Generate a summary report for interview {interview_id}. Include overall score, technical knowledge, communication clarity, problem solving, project knowledge, strengths, improvement areas, and recommendations.'},
    ]
    return _call_gemini(prompt, max_tokens=700)
