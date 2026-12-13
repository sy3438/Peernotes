import { useEffect, useState, type FormEvent } from 'react';
import { EmptyState } from '../components/EmptyState';
import { firebaseErrorMessage, formatLectureDate } from '../lib/format';
import { getCourses } from '../services/courseService';
import { createRequest, getOpenRequests } from '../services/requestService';
import type { Course, NoteRequest } from '../types';

interface RequestFormState {
  courseId: string;
  lectureDate: string;
  topic: string;
  question: string;
}

const initialForm: RequestFormState = {
  courseId: '',
  lectureDate: '',
  topic: '',
  question: '',
};

type FieldErrors = Partial<Record<keyof RequestFormState, string>>;

function validate(form: RequestFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.courseId) errors.courseId = 'Select a course.';
  if (!form.lectureDate) errors.lectureDate = 'Choose the lecture date.';
  if (!form.topic.trim()) errors.topic = 'Enter the lecture topic.';
  return errors;
}

export function RequestNotesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [requests, setRequests] = useState<NoteRequest[]>([]);
  const [form, setForm] = useState<RequestFormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [success, setSuccess] = useState('');
  const [loadError, setLoadError] = useState('');

  async function refreshRequests() {
    const nextRequests = await getOpenRequests();
    setRequests(nextRequests);
  }

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [nextCourses, nextRequests] = await Promise.all([getCourses(), getOpenRequests()]);
        if (!cancelled) {
          setCourses(nextCourses);
          setRequests(nextRequests);
        }
      } catch (error) {
        if (!cancelled) {
          setLoadError(firebaseErrorMessage(error, 'Requests could not be loaded.'));
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) {
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSaveError('');
    setSuccess('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const course = courses.find((item) => item.id === form.courseId);
    if (!course) {
      setSaveError('Select a valid course before posting a request.');
      return;
    }

    setSaving(true);
    try {
      await createRequest({
        courseId: course.id,
        courseCode: course.code,
        lectureDate: form.lectureDate,
        topic: form.topic,
        question: form.question,
      });
      setForm(initialForm);
      setSuccess('Your request was posted. Classmates can see it without your identity.');
      await refreshRequests();
    } catch (error) {
      setSaveError(firebaseErrorMessage(error, 'The request could not be saved. Your form entries are still here.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="request-page">
      <section className="request-hero" aria-labelledby="request-heading">
        <p className="page-kicker">Ask classmates for help</p>
        <h1 id="request-heading">Request notes</h1>
        <p>Ask classmates for notes from a lecture you missed.</p>
      </section>

      {success ? (
        <div className="form-alert form-alert-success" role="status">
          <p>{success}</p>
        </div>
      ) : null}

      <form className="request-form" onSubmit={(event) => void handleSubmit(event)} noValidate>
        <p className="privacy-note">Requests are displayed without the student’s identity.</p>

        {loadError ? (
          <div className="form-alert form-alert-error" role="alert">
            <p>{loadError}</p>
          </div>
        ) : null}

        {saveError ? (
          <div className="form-alert form-alert-error" role="alert">
            <p>{saveError}</p>
          </div>
        ) : null}

        <div className="form-grid">
          <div className="field">
            <label htmlFor="request-course">Course</label>
            <select
              id="request-course"
              value={form.courseId}
              aria-invalid={Boolean(errors.courseId)}
              aria-describedby={errors.courseId ? 'request-course-error' : undefined}
              onChange={(event) => setForm((current) => ({ ...current, courseId: event.target.value }))}
            >
              <option value="">Select a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} · {course.name}
                </option>
              ))}
            </select>
            {errors.courseId ? (
              <p className="field-error" id="request-course-error">
                {errors.courseId}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="request-date">Lecture date</label>
            <input
              id="request-date"
              type="date"
              value={form.lectureDate}
              aria-invalid={Boolean(errors.lectureDate)}
              aria-describedby={errors.lectureDate ? 'request-date-error' : undefined}
              onChange={(event) => setForm((current) => ({ ...current, lectureDate: event.target.value }))}
            />
            {errors.lectureDate ? (
              <p className="field-error" id="request-date-error">
                {errors.lectureDate}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label htmlFor="request-topic">Topic</label>
          <input
            id="request-topic"
            type="text"
            value={form.topic}
            placeholder="What did the lecture cover?"
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? 'request-topic-error' : undefined}
            onChange={(event) => setForm((current) => ({ ...current, topic: event.target.value }))}
          />
          {errors.topic ? (
            <p className="field-error" id="request-topic-error">
              {errors.topic}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="request-question">Specific question (optional)</label>
          <textarea
            id="request-question"
            value={form.question}
            placeholder="Is there anything in particular you need help with?"
            rows={5}
            onChange={(event) => setForm((current) => ({ ...current, question: event.target.value }))}
          />
        </div>

        <div>
          <button type="submit" className="button button-amber" disabled={saving}>
            {saving ? 'Posting request…' : 'Post request'}
          </button>
        </div>
      </form>

      <section className="request-list" aria-labelledby="request-list-heading">
        <h2 id="request-list-heading">Open requests</h2>
        {loadError ? (
          <p className="muted">Open requests could not be loaded.</p>
        ) : requests.length === 0 ? (
          <EmptyState
            title="No open requests"
            message="When classmates ask for notes, their requests will appear here without names."
          />
        ) : (
          <ul>
            {requests.map((request) => (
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
        )}
      </section>
    </div>
  );
}
