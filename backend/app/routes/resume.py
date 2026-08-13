import io
import os
from fastapi import APIRouter, File, Form, UploadFile, HTTPException
from app.utils.supabase_client import supabase
from app.ai.resume_parser import parse_resume

router = APIRouter()

@router.post('/resume/upload')
async def upload_resume(file: UploadFile = File(...), target_role: str = Form(...)):
    if file.content_type not in ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']:
        raise HTTPException(status_code=400, detail='Invalid file type')
    if file.spool_max_size > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail='File too large')

    content = await file.read()
    key = f"resumes/{file.filename}"
    upload = supabase.storage.from_('resumes').upload(key, io.BytesIO(content), {'content-type': file.content_type})
    if upload.error:
        raise HTTPException(status_code=500, detail='Upload failed')

    parsed = parse_resume(file.filename, content)
    return {'file_url': key, 'parsed': parsed}
