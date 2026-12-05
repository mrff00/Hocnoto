# handling HTTP errors: returns initialized error from the python cli

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.encoders import jsonable_encoder


# SERVICES ERRORS
from fastapi import HTTPException 
from app.services.youtube import InvalidYouTubeURL
from app.services.transcript import TranscriptUnavailable, VideoUnavailable


# LLM ERRORS 
from app.services.llm.base import LLMConfigError, LLMUnavailable








def register_exception_handlers(app: FastAPI):

    @app.exception_handler(InvalidYouTubeURL)
    async def invalid_youtube_url(request: Request, exc: InvalidYouTubeURL):
        return JSONResponse(
            status_code=400,
            content={
                "error": "INVALID_YOUTUBE_URL",
                "message": str(exc)
            }
        )

    @app.exception_handler(TranscriptUnavailable)
    async def transcript_unavailable(request: Request, exc: TranscriptUnavailable):
        return JSONResponse(
            status_code=422,
            content={
                "error": "TRANSCRIPT_UNAVAILABLE",
                "message": str(exc)
            }
        )
    @app.exception_handler(RequestValidationError)
    async def validation_error(request: Request, exc: RequestValidationError):
            return JSONResponse(
            status_code=422,
            content={
                "error": "VALIDATION_ERROR",
                "message": "The request contains invalid data.",
                "details": jsonable_encoder(exc.errors())
            }
        )
    @app.exception_handler(VideoUnavailable)
    async def transcript_unavailable(request: Request, exc: TranscriptUnavailable):
            return JSONResponse(
                status_code=404,
                content={
                    "error": "VIDEO_UNAVAILABLE",
                    "message": str(exc)
                }
            )
    @app.exception_handler(LLMUnavailable)
    async def transcript_unavailable(request: Request, exc: TranscriptUnavailable):
            return JSONResponse(
                    status_code=503,
                    content={
                        "error": "AI_UNAVAILABLE",
                        "message": str(exc)
                    }
                )
    @app.exception_handler(LLMConfigError)
    async def transcript_unavailable(request: Request, exc: TranscriptUnavailable):
                return JSONResponse(
                        status_code=401,
                        content={
                            "error": "AI_CONFIG_ERROR",
                            "message": str(exc)
                        }
                    )
    
    # Continue implementing your other handlers...