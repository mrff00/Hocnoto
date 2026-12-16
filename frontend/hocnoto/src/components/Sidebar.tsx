import type { LibraryView, SavedNote } from "../types/notes";
import { Icon } from "./Icon";

interface SidebarProps {
  items: SavedNote[];
  view: LibraryView;
  activeNoteId: string | null;
  collapsed: boolean;
  mobileOpen: boolean;
  search: string;
  onNewNote: () => void;
  onViewChange: (view: LibraryView) => void;
  onOpenNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
  onSearchChange: (value: string) => void;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

function formatShortDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(date);
}

export function Sidebar({
  items,
  view,
  activeNoteId,
  collapsed,
  mobileOpen,
  search,
  onNewNote,
  onViewChange,
  onOpenNote,
  onDeleteNote,
  onSearchChange,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const handleNewNote = () => {
    onNewNote();
    onCloseMobile();
  };

  const handleViewChange = (nextView: LibraryView) => {
    onViewChange(nextView);
    onCloseMobile();
  };

  return (
    <aside
      className={
        "sidebar" +
        (collapsed ? " sidebar--collapsed" : "") +
        (mobileOpen ? " sidebar--mobile-open" : "")
      }
      aria-label="Main navigation"
    >
      <div className="sidebar-brand">
        <div className="brand-lockup">
          <span className="brand-symbol">
            <Icon name="mark" size={21} />
          </span>
          {!collapsed && <span className="brand-name">hocnoto</span>}
        </div>
        <button
          className="icon-button sidebar-collapse"
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Icon name="panel" size={18} />
        </button>
        <button
          className="icon-button sidebar-mobile-close"
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
        >
          <Icon name="close" size={19} />
        </button>
      </div>

      <div className="sidebar-primary">
        <button className="new-note-button" type="button" onClick={handleNewNote}>
          <Icon name="plus" size={17} />
          {!collapsed && <span>New notes</span>}
          {collapsed && <span className="visually-hidden">New notes</span>}
        </button>

        <nav className="primary-nav" aria-label="Library views">
          <button
            className={"nav-link" + (view === "recent" ? " nav-link--active" : "")}
            type="button"
            onClick={() => handleViewChange("recent")}
            title={collapsed ? "Recent" : undefined}
          >
            <Icon name="clock" size={17} />
            {!collapsed && <span>Recent</span>}
          </button>
          <button
            className={"nav-link" + (view === "library" ? " nav-link--active" : "")}
            type="button"
            onClick={() => handleViewChange("library")}
            title={collapsed ? "Library" : undefined}
          >
            <Icon name="library" size={17} />
            {!collapsed && <span>Library</span>}
          </button>
        </nav>
      </div>

      {!collapsed && (
        <div className="sidebar-list-area">
          <div className="sidebar-section-heading">
            <span>{view === "recent" ? "RECENT NOTES" : "YOUR LIBRARY"}</span>
            <span className="sidebar-count">{items.length}</span>
          </div>

          <label className="sidebar-search">
            <Icon name="search" size={15} />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search notes"
              aria-label="Search saved notes"
            />
            {search && (
              <button
                className="search-clear"
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
              >
                <Icon name="close" size={13} />
              </button>
            )}
          </label>

          <div className="saved-list">
            {items.length === 0 ? (
              <p className="sidebar-empty">
                {search ? "No notes match your search." : "Your saved notes will appear here."}
              </p>
            ) : (
              items.map((item) => (
                <div
                  className={
                    "saved-row" + (activeNoteId === item.id ? " saved-row--active" : "")
                  }
                  key={item.id}
                >
                  <button
                    className="saved-item-open"
                    type="button"
                    onClick={() => {
                      onOpenNote(item.id);
                      onCloseMobile();
                    }}
                    title={item.title}
                  >
                    <span className="saved-item-icon">
                      <Icon name="file" size={15} />
                    </span>
                    <span className="saved-item-copy">
                      <span className="saved-item-title">{item.title}</span>
                      <span className="saved-item-date">{formatShortDate(item.createdAt)}</span>
                    </span>
                  </button>
                  <button
                    className="saved-item-delete"
                    type="button"
                    onClick={() => onDeleteNote(item.id)}
                    aria-label={"Delete " + item.title}
                    title="Delete note"
                  >
                    <Icon name="trash" size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {collapsed && (
        <div className="collapsed-list-hint" title="Open the sidebar to browse saved notes">
          <Icon name="file" size={17} />
          <span>{items.length}</span>
        </div>
      )}

      <div className="sidebar-footer">
        <span className="footer-mark" />
        {!collapsed && (
          <div>
            <span className="footer-title">A quieter way to study</span>
            <span className="footer-subtitle">Saved on this device</span>
          </div>
        )}
      </div>
    </aside>
  );
}
