import type { Notes, NotesResponse } from '../types/notes.ts'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/+$/, "");

interface ApiErrorBody {
  message?: string;
  error?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function generateNotes(url: string): Promise<Notes> {
  let response: Response;

  try {
    response = await fetch(API_BASE_URL + "/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
  } catch {
    throw new Error(
      "Could not connect to the Hocnoto API. Make sure the FastAPI backend is running."
    );
  }

  const payload: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorBody = (isRecord(payload) ? payload : {}) as ApiErrorBody;
    throw new Error(
      errorBody.message ||
        "Hocnoto could not generate notes. Please check the link and try again."
    );
  }

  if (!isRecord(payload) || !isRecord(payload.notes)) {
    throw new Error("The API returned an unexpected response. Please try again.");
  }

  return (payload as unknown as NotesResponse).notes;
}
