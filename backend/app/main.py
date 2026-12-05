import os 
from dotenv import load_dotenv
from fastapi import FastAPI
from app.exceptions.handlers import register_exception_handlers

from app.api.routes.notes import router as notes_router

load_dotenv()

app = FastAPI(title=os.getenv("APP_NAME", "Hocnoto"))

register_exception_handlers(app)


app.include_router(notes_router)

@app.get("/api/health")
def health():
    return {"status": "ok"}

# Add an import for router to register POST response

