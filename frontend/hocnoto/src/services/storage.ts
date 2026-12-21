import type { SavedNote } from '../types/notes';

const STORAGE_KEY = "hocnoto.saved-notes.v1";

function isSavedNote(value: unknown): value is SavedNote {
  if (typeof value !== "object" || value === null) return false;

  const item = value as Partial<SavedNote>;
  return (
    typeof item.id === "string" &&
    typeof item.url === "string" &&
    typeof item.title === "string" &&
    typeof item.createdAt === "string" &&
    typeof item.notes === "object" &&
    item.notes !== null &&
    typeof item.notes.title === "string"
  );
}

export function readSavedNotes(): SavedNote[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isSavedNote) : [];
  } catch {
    return [];
  }
}

/** Returns false when browser storage is unavailable or full. */
export function writeSavedNotes(notes: SavedNote[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    return true;
  } catch {
    return false;
  }
}
