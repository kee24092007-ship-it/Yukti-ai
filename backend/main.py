import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import health, profile, resume, jobs, interviews, coding, reports, ai

app = FastAPI(title='YUKTI AI API')

origins = [origin.strip() for origin in os.getenv('CORS_ORIGINS', 'http://localhost:5173').split(',') if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=['*'], allow_headers=['*'])

app.include_router(health.router, prefix='/api')
app.include_router(profile.router, prefix='/api')
app.include_router(resume.router, prefix='/api')
app.include_router(jobs.router, prefix='/api')
app.include_router(interviews.router, prefix='/api')
app.include_router(coding.router, prefix='/api')
app.include_router(reports.router, prefix='/api')
app.include_router(ai.router, prefix='/api')
