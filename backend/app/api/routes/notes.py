from fastapi import APIRouter, Depends

# handling HTTP errors: returns initialized error from the python cli

# SERVICES ERRORS
from fastapi import HTTPException 
from app.services.youtube import InvalidYouTubeURL
from app.services.transcript import TranscriptUnavailable, VideoUnavailable


# LLM ERRORS 
from app.services.llm.base import LLMConfigError, LLMUnavailable


from app.api.deps import get_llm_client
from app.schemas.api import NoteRequest, NoteResponse
from app.services.llm.base import LLMClient
from app.services.pipeline import video_to_notes

router = APIRouter(prefix="/api")


@router.post("/notes", response_model=NoteResponse)
def create_notes(request: NoteRequest, client: LLMClient = Depends(get_llm_client)):
    try:
        notes = video_to_notes(request.url, client)
    except InvalidYouTubeURL as exc:
        raise HTTPException(
            status_code=400,
            detail="Bad Request: " + str(exc)
        ) from exc
    except TranscriptUnavailable as exc:
        raise HTTPException(
                    status_code=422,
                    detail="Unprocessable Entry: " + str(exc)
                ) from exc
    except VideoUnavailable as exc:
            raise HTTPException(
                        status_code=404,
                        detail="Not found: " + str(exc)
                    ) from exc
    except LLMUnavailable as exc:
            raise HTTPException(
                status_code=503,
                detail="AI Service Unavailable: " + str(exc)
            )
    except LLMConfigError as exc:
        raise HTTPException(
            status_code=401,
            detail=str(exc)
        )

    return NoteResponse(notes=notes)