import type { LectureGroup as LectureGroupData } from '../types';
import { formatLectureDate } from '../lib/format';
import { NoteCard } from './NoteCard';

interface LectureGroupProps {
  group: LectureGroupData;
}

export function LectureGroup({ group }: LectureGroupProps) {
  const count = group.notes.length;
  const compareMode = count > 1;

  return (
    <section className="lecture-group" aria-labelledby={`group-${group.key}`}>
      <div className="lecture-group-header">
        <div>
          <div className="header-badges">
            <span className="badge badge-course">{group.courseCode}</span>
          </div>
          <h2 id={`group-${group.key}`}>{group.topic}</h2>
          <p className="lecture-meta">
            {group.professor} · {formatLectureDate(group.lectureDate)} · Section {group.section}
          </p>
        </div>
        <span className="submission-count">
          {count} {count === 1 ? 'note submission' : 'note submissions'}
        </span>
      </div>

      {compareMode ? (
        <p className="field-hint">
          Compare these submissions side by side to see which topics, examples, and explanations each set includes.
        </p>
      ) : null}

      <div className={`submission-grid${compareMode ? ' multiple' : ''}`}>
        {group.notes.map((note, index) => (
          <NoteCard key={note.id} note={note} index={index} compareMode={compareMode} />
        ))}
      </div>
    </section>
  );
}
