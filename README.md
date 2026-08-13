# YUKTI AI

Intelligent Interviews. Smarter Preparation.

## Overview

YUKTI AI is a full-stack interview preparation platform with:

- React + Vite + Tailwind frontend
- FastAPI backend
- Supabase authentication, storage, and database
- Gemini AI for question generation and evaluation
- Judge0 for coding evaluation
- Browser Speech Recognition / Speech Synthesis
- MediaPipe face presence checks

## Project Structure

```
yukti-ai/
├── frontend/
│   ├── src/
│   ├── package.json
│   └── .env.example
├── backend/
│   ├── app/
│   ├── requirements.txt
│   ├── main.py
│   └── .env.example
└── README.md
```

## Local Setup

### 1. Create Supabase project

1. Create a Supabase project.
2. Enable Auth providers (email/password).
3. Create a storage bucket named `resumes`.
4. Create database tables using the SQL schema in `backend/db_schema.sql` or via Supabase SQL editor.

### 2. Configure environment variables

Copy `.env.example` in both `frontend` and `backend` and set:

Frontend:

- `VITE_API_URL` (e.g. `http://localhost:8000`)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Backend:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `GEMINI_API_KEY`
- `GEMINI_API_URL` (optional, default is OpenAI-compatible endpoint)
- `JUDGE0_API_URL`
- `CORS_ORIGINS` (comma-separated origins)

### 3. Install dependencies

```bash
cd frontend
npm install
cd ../backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Run locally

```bash
cd backend
.\.venv\Scripts\activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

```bash
cd frontend
npm run dev
```

### 5. Deployment

- Frontend: Deploy `frontend` to Vercel.
- Backend: Deploy `backend` to Render or any Python server.
- Use environment variables in deployment settings.

## Notes

- The app uses Supabase Auth for login/register and session persistence.
- Resume parsing uses PyMuPDF and python-docx.
- Audio capture uses browser Web Speech API and SpeechSynthesis.
- Face presence uses MediaPipe Tasks Vision.
- Coding evaluation is performed through Judge0.
