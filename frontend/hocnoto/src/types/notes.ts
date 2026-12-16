export interface Subtopic {
  heading: string;
  points: string[];
}

export interface Topic {
  heading: string;
  explanation: string;
  subtopics: Subtopic[];
}

export interface KeyConcept {
  term: string;
  definition: string;
}

export interface Example {
  description: string;
  related_topic: string;
}

export interface Notes {
  title: string;
  overview: string;
  topics: Topic[];
  key_concepts: KeyConcept[];
  examples: Example[];
  summary_bullets: string[];
  conclusion: string;
}

export interface NotesResponse {
  notes: Notes;
}

export interface SavedNote {
  id: string;
  url: string;
  title: string;
  createdAt: string;
  notes: Notes;
}

export type LibraryView = "recent" | "library";
