import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Icon } from "./components/Icon";
import { NotesDocument } from "./components/NotesDocuments";
import { Sidebar } from "./components/Sidebar";
import { generateNotes } from "./services/api";
import { readSavedNotes, writeSavedNotes } from "./services/storage";
import type { LibraryView, SavedNote } from "./types/notes";
import { validateYouTubeUrl } from "./utils/youtube";
import "./App.css";

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 9);
}

function WelcomeWorkspace({
  url,
  loading,
  error,
  onUrlChange,
  onSubmit,
}: {
  url: string;
  loading: boolean;
  error: string | null;
  onUrlChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <div className="welcome-workspace">
      <div className="welcome-copy">
        <p className="eyebrow">
          <span /> YOUR PERSONAL STUDY SPACE
        </p>
        <h1>
          Make more of
          <br />
          <em>what you watch.</em>
        </h1>
        <p className="welcome-description">
          Turn a YouTube video into clear, structured notes you can return to
          whenever you need them.
        </p>
      </div>

      <form className="url-form" onSubmit={onSubmit} noValidate>
        <label htmlFor="youtube-url">YouTube video link</label>
        <div className="url-input-row">
          <span className="url-icon">
            <Icon name="youtube" size={19} />
          </span>
          <input
            id="youtube-url"
            type="url"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(event) => onUrlChange(event.target.value)}
            disabled={loading}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "url-error" : "url-help"}
          />
          <button
            className="generate-button"
            type="submit"
            disabled={loading || !url.trim()}
          >
            {loading ? (
              <>
                <Icon name="loader" size={16} className="spin" />
                <span>Generating</span>
              </>
            ) : (
              <>
                <span>Generate notes</span>
                <span className="button-arrow">→</span>
              </>
            )}
          </button>
        </div>
        {error ? (
          <p className="form-error" id="url-error" role="alert">
            {error}
          </p>
        ) : (
          <p className="form-help" id="url-help">
            Supports standard YouTube watch links and youtu.be links.
          </p>
        )}
        {loading && (
          <div className="loading-message" role="status" aria-live="polite">
            <span className="loading-indicator" />
            <div>
              <strong>Preparing your study notes</strong>
              <span>
                Hocnoto is processing the video transcript and organizing the
                key ideas.
              </span>
            </div>
          </div>
        )}
      </form>

      {!loading && (
        <div className="workflow-note" aria-label="How Hocnoto works">
          <div>
            <span>01</span>
            <p>Paste a video</p>
          </div>
          <span className="workflow-divider" />
          <div>
            <span>02</span>
            <p>Build your notes</p>
          </div>
          <span className="workflow-divider" />
          <div>
            <span>03</span>
            <p>Keep learning</p>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>(() =>
    readSavedNotes(),
  );
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [view, setView] = useState<LibraryView>("recent");
  const [url, setUrl] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [storageWarning, setStorageWarning] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeNote =
    savedNotes.find((item) => item.id === activeNoteId) ?? null;

  const sidebarItems = useMemo(() => {
    const sorted = [...savedNotes].sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
    const query = search.trim().toLowerCase();
    const searchable = query
      ? sorted
      : view === "recent"
        ? sorted.slice(0, 8)
        : sorted;

    return searchable.filter((item) =>
      item.title.toLowerCase().includes(query),
    );
  }, [savedNotes, search, view]);

  function startNewNote() {
    setActiveNoteId(null);
    setUrl("");
    setError(null);
    setStorageWarning(false);
  }

  function openNote(id: string) {
    setActiveNoteId(id);
    setError(null);
    setStorageWarning(false);
  }

  function deleteNote(id: string) {
    const next = savedNotes.filter((item) => item.id !== id);
    setSavedNotes(next);
    const persisted = writeSavedNotes(next);
    setStorageWarning(!persisted);
    if (activeNoteId === id) setActiveNoteId(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;

    const validation = validateYouTubeUrl(url);
    if (!validation.valid) {
      setError(validation.message);
      return;
    }

    setError(null);
    setStorageWarning(false);
    setLoading(true);

    try {
      const notes = await generateNotes(validation.normalizedUrl);
      const savedNote: SavedNote = {
        id: createId(),
        url: validation.normalizedUrl,
        title: notes.title,
        createdAt: new Date().toISOString(),
        notes,
      };

      const next = [savedNote, ...savedNotes];
      setSavedNotes(next);
      setActiveNoteId(savedNote.id);
      setUrl("");
      setStorageWarning(!writeSavedNotes(next));
    } catch (generationError) {
      setError(
        generationError instanceof Error
          ? generationError.message
          : "Something went wrong while generating your notes. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-shell">
      {mobileOpen && (
        <button
          className="sidebar-scrim"
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <Sidebar
        items={sidebarItems}
        view={view}
        activeNoteId={activeNoteId}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        search={search}
        onNewNote={startNewNote}
        onViewChange={setView}
        onOpenNote={openNote}
        onDeleteNote={deleteNote}
        onSearchChange={setSearch}
        onToggleCollapse={() => setCollapsed((value) => !value)}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="main-panel">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="icon-button mobile-menu-button"
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Icon name="menu" size={20} />
            </button>
            <div className="breadcrumbs">
              <span>Workspace</span>
              <span className="breadcrumb-separator">/</span>
              <strong>{activeNote ? activeNote.title : "New notes"}</strong>
            </div>
          </div>
          <div className="workspace-status">
            <span className="status-dot" />
            <span>Personal workspace</span>
          </div>
        </header>

        <main className="workspace-content">
          {storageWarning && (
            <div className="storage-warning" role="status">
              Your notes are open, but this browser could not update local
              storage. Check available browser storage.
            </div>
          )}
          {activeNote ? (
            <NotesDocument savedNote={activeNote} />
          ) : (
            <WelcomeWorkspace
              url={url}
              loading={loading}
              error={error}
              onUrlChange={(value) => {
                setUrl(value);
                if (error) setError(null);
              }}
              onSubmit={handleSubmit}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
