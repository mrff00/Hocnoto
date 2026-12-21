# pydantic request and response models

from pydantic import BaseModel

from app.schemas.notes import Notes


class NoteRequest(BaseModel): 
    url: str


class NoteResponse(BaseModel):
    notes: Notes