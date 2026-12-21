import type { SavedNote } from "../types/notes.ts";
import { Icon } from "./Icon";

interface NotesDocumentProps {
  savedNote: SavedNote;
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function NotesDocument({ savedNote }: NotesDocumentProps) {
  const { notes } = savedNote;

  return (
    <article className="notes-document">
      <div className="document-toolbar">
        <div className="document-date">
          <span className="document-status-dot" />
          Saved {formatDate(savedNote.createdAt)}
        </div>
        <a
          className="source-link"
          href={savedNote.url}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="youtube" size={16} />
          <span>Original video</span>
          <Icon name="external" size={13} />
        </a>
      </div>

      <header className="document-title-block">
        <p className="document-kicker">STUDY NOTES</p>
        <h1>{notes.title}</h1>
        {notes.overview && (
          <p className="document-overview">{notes.overview}</p>
        )}
      </header>

      {notes.topics.length > 0 && (
        <section className="document-section">
          <div className="section-heading-row">
            <span className="section-number">01</span>
            <h2>Topics</h2>
          </div>
          <div className="topics-list">
            {notes.topics.map((topic, index) => (
              <section
                className="topic-block"
                key={topic.heading + "-" + index}
              >
                <h3>{topic.heading}</h3>
                {topic.explanation && <p>{topic.explanation}</p>}
                {topic.subtopics.length > 0 && (
                  <div className="subtopics-list">
                    {topic.subtopics.map((subtopic, subtopicIndex) => (
                      <div
                        className="subtopic-block"
                        key={subtopic.heading + "-" + subtopicIndex}
                      >
                        <h4>{subtopic.heading}</h4>
                        {subtopic.points.length > 0 && (
                          <ul>
                            {subtopic.points.map((point, pointIndex) => (
                              <li key={pointIndex}>{point}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>
        </section>
      )}

      {notes.key_concepts.length > 0 && (
        <section className="document-section">
          <div className="section-heading-row">
            <span className="section-number">02</span>
            <h2>Key concepts</h2>
          </div>
          <dl className="concept-list">
            {notes.key_concepts.map((concept, index) => (
              <div className="concept-row" key={concept.term + "-" + index}>
                <dt>{concept.term}</dt>
                <dd>{concept.definition}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {notes.examples.length > 0 && (
        <section className="document-section">
          <div className="section-heading-row">
            <span className="section-number">03</span>
            <h2>Examples</h2>
          </div>
          <div className="examples-list">
            {notes.examples.map((example, index) => (
              <div
                className="example-row"
                key={example.description + "-" + index}
              >
                <span className="example-mark">“</span>
                <div>
                  <p>{example.description}</p>
                  {example.related_topic && (
                    <span className="example-topic">
                      {example.related_topic}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {notes.summary_bullets.length > 0 && (
        <section className="document-section">
          <div className="section-heading-row">
            <span className="section-number">04</span>
            <h2>Summary</h2>
          </div>
          <ol className="summary-list">
            {notes.summary_bullets.map((bullet, index) => (
              <li key={index}>
                <span className="summary-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {notes.conclusion && (
        <section className="document-section conclusion-section">
          <div className="section-heading-row">
            <span className="section-number">05</span>
            <h2>Conclusion</h2>
          </div>
          <p className="conclusion-copy">{notes.conclusion}</p>
        </section>
      )}

      <footer className="document-footer">
        <span>End of notes</span>
        <span>Generated with Hocnoto</span>
      </footer>
    </article>
  );
}
