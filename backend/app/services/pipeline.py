from app.schemas.notes import Notes
from app.services.cleaning import clean_transcript
from app.services.llm.base import LLMClient
from app.services.note_generator import generate_notes
from app.services.transcript import fetch_transcript
from app.services.youtube import parse_video_id


def video_to_notes(
    url: str, client: LLMClient, prompt_version: str = "v2"
    ) -> tuple[str, Notes]:
    video_id = parse_video_id(url)
    transcript = fetch_transcript(video_id)
    cleaned = clean_transcript(transcript)
    notes = generate_notes(cleaned, client, prompt_version)


    return video_id, notes