import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Check, Minus } from 'lucide-react';
import type { Note } from '../types';
import { TopicBadge } from './TopicBadge';

interface NoteCardProps {
  note: Note;
  index: number;
  compareMode: boolean;
}

export function NoteCard({ note, index, compareMode }: NoteCardProps) {
  const [expanded, setExpanded] = useState(false);
  const hasExamples = note.classExample.trim().length > 0;
  const hasMissingExplanation = note.missingExplanation.trim().length > 0;
  const previewId = `preview-${note.id}`;

  return (
    <article className="note-card">
      <div className="header-badges">
        {compareMode ? <h3>Submission {index + 1}</h3> : <h3>Shared notes</h3>}
        {note.verified ? <span className="badge badge-verified">Verified</span> : null}
        {note.isDemo ? <span className="badge badge-demo">Fictional demo</span> : null}
      </div>

      {!compareMode ? (
        <p className="lecture-meta">
          {note.courseCode} · {note.professor} · Section {note.section}
        </p>
      ) : null}

      <p className="note-summary">{note.summary}</p>

      {note.topicsCovered.length > 0 ? (
        <ul className="topic-list" aria-label="Topics covered">
          {note.topicsCovered.map((topic) => (
            <TopicBadge key={topic} topic={topic} />
          ))}
        </ul>
      ) : null}

      <div className="coverage-flags">
        <span className={`flag ${hasExamples ? 'flag-yes' : 'flag-no'}`}>
          {hasExamples ? <Check size={13} aria-hidden="true" /> : <Minus size={13} aria-hidden="true" />}
          {hasExamples ? 'Includes class examples' : 'No class examples'}
        </span>
        <span className={`flag ${hasMissingExplanation ? 'flag-yes' : 'flag-no'}`}>
          {hasMissingExplanation ? <Check size={13} aria-hidden="true" /> : <Minus size={13} aria-hidden="true" />}
          {hasMissingExplanation ? 'Includes missing-slide explanations' : 'No missing-slide explanations'}
        </span>
      </div>

      <button
        type="button"
        className="button button-ghost"
        aria-expanded={expanded}
        aria-controls={previewId}
        onClick={() => setExpanded((current) => !current)}
      >
        <BookOpen size={16} aria-hidden="true" />
        {expanded ? 'Hide preview' : 'Preview details'}
      </button>

      {expanded ? (
        <div className="preview-panel" id={previewId}>
          <h4>Notes preview</h4>
          <p>{note.content.slice(0, 280)}{note.content.length > 280 ? '…' : ''}</p>
          {hasMissingExplanation ? (
            <>
              <h4>Explanation missing from the slides</h4>
              <p>{note.missingExplanation}</p>
            </>
          ) : null}
          {hasExamples ? (
            <>
              <h4>Example from class</h4>
              <p>{note.classExample}</p>
            </>
          ) : null}
          {note.keyTakeaways.trim() ? (
            <>
              <h4>Key takeaways</h4>
              <p>{note.keyTakeaways}</p>
            </>
          ) : null}
        </div>
      ) : null}

      <div className="note-card-footer">
        <span className="badge badge-helpful">Helpful {note.helpfulCount}</span>
        <Link className="button button-primary" to={`/notes/${note.id}`}>
          View notes
        </Link>
      </div>
    </article>
  );
}
