import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { HelpfulButton } from '../components/HelpfulButton';
import { LoadingState } from '../components/LoadingState';
import { TopicBadge } from '../components/TopicBadge';
import { firebaseErrorMessage, formatLectureDate } from '../lib/format';
import { getNoteById, hasUserVoted, voteHelpful } from '../services/noteService';
import type { Note } from '../types';

export function ViewNotesPage() {
  const { noteId } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [missing, setMissing] = useState(false);
  const [error, setError] = useState('');
  const [voted, setVoted] = useState(false);
  const [voting, setVoting] = useState(false);
  const [voteMessage, setVoteMessage] = useState('');

  async function loadNote() {
    if (!noteId) {
      setMissing(true);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');
    setMissing(false);
    setVoteMessage('');

    try {
      const nextNote = await getNoteById(noteId);
      if (!nextNote) {
        setNote(null);
        setMissing(true);
        return;
      }

      setNote(nextNote);
      try {
        setVoted(await hasUserVoted(noteId));
      } catch {
        setVoted(false);
      }
    } catch (loadError) {
      setError(firebaseErrorMessage(loadError, 'This note could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialNote() {
      if (!noteId) {
        setMissing(true);
        setLoading(false);
        return;
      }

      try {
        const nextNote = await getNoteById(noteId);
        if (cancelled) {
          return;
        }
        if (!nextNote) {
          setNote(null);
          setMissing(true);
          return;
        }

        setNote(nextNote);
        setMissing(false);
        setError('');
        try {
          const alreadyVoted = await hasUserVoted(noteId);
          if (!cancelled) {
            setVoted(alreadyVoted);
          }
        } catch {
          if (!cancelled) {
            setVoted(false);
          }
        }
      } catch (loadError) {
        if (!cancelled) {
          setError(firebaseErrorMessage(loadError, 'This note could not be loaded.'));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadInitialNote();
    return () => {
      cancelled = true;
    };
  }, [noteId]);

  async function handleVote() {
    if (!note || voted || voting) {
      return;
    }

    setVoting(true);
    setVoteMessage('');
    try {
      const nextCount = await voteHelpful(note.id);
      setNote({ ...note, helpfulCount: nextCount });
      setVoted(true);
      setVoteMessage('Your helpful vote was saved.');
    } catch (voteError) {
      setVoteMessage(firebaseErrorMessage(voteError, 'The helpful vote could not be saved.'));
    } finally {
      setVoting(false);
    }
  }

  if (loading) {
    return <LoadingState label="Loading note…" />;
  }

  if (error) {
    return <ErrorState title="Could not load this note" message={error} onRetry={() => void loadNote()} />;
  }

  if (missing || !note) {
    return (
      <EmptyState
        title="Note not found"
        message="This note may have been removed, or the link may be incomplete."
        action={
          <Link className="button button-primary" to="/">
            Back to notes
          </Link>
        }
      />
    );
  }

  return (
    <div className="view-page">
      <Link className="back-link" to="/">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to notes
      </Link>

      <article className="note-article">
        <header className="note-article-header">
          <div>
            <div className="header-badges">
              <span className="badge badge-course">{note.courseCode}</span>
              {note.verified ? <span className="badge badge-verified">Verified</span> : null}
              {note.isDemo ? <span className="badge badge-demo">Fictional demo</span> : null}
            </div>
            <h1>{note.topic}</h1>
            <p className="note-article-meta">
              {note.professor} · {formatLectureDate(note.lectureDate)} · Section {note.section}
            </p>
          </div>
          <div>
            <HelpfulButton
              count={note.helpfulCount}
              voted={voted}
              disabled={voting}
              onVote={() => void handleVote()}
            />
            {voteMessage ? (
              <p className="vote-message" role="status">
                {voteMessage}
              </p>
            ) : null}
          </div>
        </header>

        <section className="reading-section">
          <h2>Summary</h2>
          <p>{note.summary}</p>
        </section>

        {note.topicsCovered.length > 0 ? (
          <section className="reading-section">
            <h2>Topics covered</h2>
            <ul className="topic-list">
              {note.topicsCovered.map((topic) => (
                <TopicBadge key={topic} topic={topic} />
              ))}
            </ul>
          </section>
        ) : null}

        <section className="reading-section">
          <h2>Lecture notes</h2>
          <div className="note-body">{note.content}</div>
        </section>

        {note.missingExplanation.trim() ? (
          <section className="reading-section callout-missing">
            <h2>Explanation missing from the slides</h2>
            <p>{note.missingExplanation}</p>
          </section>
        ) : null}

        {note.classExample.trim() ? (
          <section className="reading-section callout-example">
            <h2>Example from class</h2>
            <p>{note.classExample}</p>
          </section>
        ) : null}

        {note.keyTakeaways.trim() ? (
          <section className="reading-section callout-takeaway">
            <h2>Key takeaways</h2>
            <p>{note.keyTakeaways}</p>
          </section>
        ) : null}
      </article>
    </div>
  );
}
