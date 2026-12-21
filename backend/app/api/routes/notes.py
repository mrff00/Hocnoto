from fastapi import APIRouter, Depends


from app.api.deps import get_llm_client
from app.schemas.api import NoteRequest, NoteResponse
from app.services.llm.base import LLMClient
from app.services.pipeline import video_to_notes

router = APIRouter(prefix="/api")



@router.post("/notes", response_model=NoteResponse)
def create_notes(
    request: NoteRequest,
    client: LLMClient = Depends(get_llm_client)
):
    notes = video_to_notes(request.url, client)

    return NoteResponse(notes=notes)

