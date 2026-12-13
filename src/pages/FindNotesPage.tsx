import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LectureGroup } from '../components/LectureGroup';
import { LoadingState } from '../components/LoadingState';
import { SearchFilters } from '../components/SearchFilters';
import { firebaseErrorMessage, formatLectureDate } from '../lib/format';
import { filterNotes, groupNotesByLecture, uniqueSorted } from '../lib/search';
import { getCourses } from '../services/courseService';
import { getNotes } from '../services/noteService';
import { getOpenRequests } from '../services/requestService';
import type { Course, Note, NoteFilters, NoteRequest } from '../types';

const emptyFilters: NoteFilters = {
  query: '',
  courseCode: '',
  professor: '',
  lectureDate: '',
  section: '',
};

export function FindNotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [requests, setRequests] = useState<NoteRequest[]>([]);
  const [filters, setFilters] = useState<NoteFilters>(emptyFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadData() {
    setLoading(true);
    setError('');
    try {
      const [nextNotes, nextCourses, nextRequests] = await Promise.all([
        getNotes(),
        getCourses(),
        getOpenRequests().catch(() => []),
      ]);
      setNotes(nextNotes);
      setCourses(nextCourses);
      setRequests(nextRequests);
    } catch (loadError) {
      setError(firebaseErrorMessage(loadError, 'Notes could not be loaded from Firestore.'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      try {
        const [nextNotes, nextCourses, nextRequests] = await Promise.all([
          getNotes(),
          getCourses(),
          getOpenRequests().catch(() => []),
        ]);
        if (!cancelled) {
          setNotes(nextNotes);
          setCourses(nextCourses);
          setRequests(nextRequests);
          setError('');
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(firebaseErrorMessage(loadError, 'Notes could not be loaded from Firestore.'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadInitialData();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredNotes = useMemo(() => filterNotes(notes, filters), [notes, filters]);
  const groups = useMemo(() => groupNotesByLecture(filteredNotes), [filteredNotes]);

  const courseOptions = uniqueSorted([
    ...courses.map((course) => course.code),
    ...notes.map((note) => note.courseCode),
  ]);
  const professorOptions = uniqueSorted(notes.map((note) => note.professor));
  const sectionOptions = uniqueSorted(notes.map((note) => note.section));

  const visibleRequests = requests.filter((request) => {
    if (filters.courseCode && request.courseCode !== filters.courseCode) {
      return false;
    }
    return true;
  });

  const hasDemoNotes = notes.some((note) => note.isDemo);

  return (
    <div>
      <section className="find-hero" aria-labelledby="find-heading">
        <p className="page-kicker">Discover shared lecture notes</p>
        <h1 id="find-heading">Find lecture notes</h1>
        <p className="hero-copy">
          Search notes shared by students in your classes. Compare submissions for the same lecture
          before opening a full set of notes.
        </p>
        <SearchFilters
          filters={filters}
          courses={courseOptions}
          professors={professorOptions}
          sections={sectionOptions}
          onChange={setFilters}
          onClear={() => setFilters(emptyFilters)}
        />
      </section>

      {loading ? <LoadingState label="Loading lecture notes…" /> : null}

      {!loading && error ? (
        <ErrorState title="Could not load notes" message={error} onRetry={() => void loadData()} />
      ) : null}

      {!loading && !error ? (
        <>
          <div className="results-toolbar">
            <p>
              {filteredNotes.length} {filteredNotes.length === 1 ? 'note' : 'notes'} found
              {groups.length > 0 ? ` across ${groups.length} ${groups.length === 1 ? 'lecture' : 'lectures'}` : ''}
            </p>
            {hasDemoNotes ? <span className="badge badge-demo">Includes fictional demonstration data</span> : null}
          </div>

          {notes.length === 0 ? (
            <EmptyState
              title="No notes have been shared yet"
              message="Upload the first set of notes so classmates can find them here."
              action={
                <Link className="button button-teal" to="/upload">
                  Upload notes
                </Link>
              }
            />
          ) : null}

          {notes.length > 0 && filteredNotes.length === 0 ? (
            <EmptyState
              title="No matching notes"
              message="Try a different topic, course, or filter combination. Clearing filters will show every shared note."
              action={
                <button type="button" className="button button-primary" onClick={() => setFilters(emptyFilters)}>
                  Clear filters
                </button>
              }
            />
          ) : null}

          {groups.map((group) => (
            <LectureGroup key={group.key} group={group} />
          ))}

          {visibleRequests.length > 0 ? (
            <section className="requests-panel" aria-labelledby="open-requests-heading">
              <h2 id="open-requests-heading">Classmates are looking for notes</h2>
              <p className="muted">
                These requests are shown without student identities. Share notes if you attended the lecture.
              </p>
              <ul>
                {visibleRequests.map((request) => (
                  <li key={request.id} className="request-item">
                    <strong>
                      {request.courseCode} · {request.topic}
                    </strong>
                    <div className="muted">
                      {formatLectureDate(request.lectureDate)}
                      {request.isDemo ? ' · Fictional demo request' : ''}
                    </div>
                    {request.question ? <p>{request.question}</p> : null}
                  </li>
                ))}
              </ul>
              <p>
                <Link to="/upload">Upload notes for a requested lecture</Link>
              </p>
            </section>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
