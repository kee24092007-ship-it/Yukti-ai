from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.utils.supabase_client import supabase

router = APIRouter()

class ProfileResponse(BaseModel):
    id: str
    email: str
    role: str
    full_name: str | None = None
    target_role: str | None = None

@router.get('/profile', response_model=ProfileResponse)
def get_profile():
    user = supabase.auth.get_user().data.user
    if not user:
        raise HTTPException(status_code=401, detail='Unauthorized')

    profile = supabase.table('profiles').select('*').eq('id', user.id).single().execute()
    data = profile.data or {}
    return {
        'id': user.id,
        'email': user.email,
        'role': data.get('role', user.user_metadata.get('role', 'candidate')),
        'full_name': data.get('full_name'),
        'target_role': data.get('target_role'),
    }
