import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { firebaseErrorMessage, formatLectureDate, parseTopics } from '../lib/format';
import { getCourses } from '../services/courseService';
import { createNote } from '../services/noteService';
import { getOpenRequests } from '../services/requestService';
import type { Course, NoteRequest } from '../types';

interface UploadFormState {
  courseId: string;
  professor: string;
  section: string;
  lectureDate: string;
  topic: string;
  summary: string;
  topicsCovered: string;
  content: string;
  missingExplanation: string;
  classExample: string;
  keyTakeaways: string;
  confirmed: boolean;
}

const initialForm: UploadFormState = {
  courseId: '',
  professor: '',
  section: '',
  lectureDate: '',
  topic: '',
  summary: '',
  topicsCovered: '',
  content: '',
  missingExplanation: '',
  classExample: '',
  keyTakeaways: '',
  confirmed: false,
};

type FieldErrors = Partial<Record<keyof UploadFormState, string>>;

function validate(form: UploadFormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.courseId) errors.courseId = 'Select a course.';
  if (!form.professor.trim()) errors.professor = 'Enter the professor.';
  if (!form.section.trim()) errors.section = 'Enter the section.';
  if (!form.lectureDate) errors.lectureDate = 'Choose the lecture date.';
  if (!form.topic.trim()) errors.topic = 'Enter the lecture topic.';
  if (!form.summary.trim()) errors.summary = 'Add a short summary so classmates can compare notes.';
  if (parseTopics(form.topicsCovered).length === 0) {
    errors.topicsCovered = 'List at least one topic covered.';
  }
  if (!form.content.trim()) errors.content = 'Paste the lecture notes.';
  if (!form.confirmed) errors.confirmed = 'Confirm that these notes belong to you and may be shared.';
  return errors;
}

export function UploadNotesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [requests, setRequests] = useState<NoteRequest[]>([]);
  const [form, setForm] = useState<UploadFormState>(initialForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [createdId, setCreatedId] = useState('');
  const [coursesError, setCoursesError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const [nextCourses, nextRequests] = await Promise.all([
          getCourses(),
          getOpenRequests().catch(() => []),
        ]);
        if (!cancelled) {
          setCourses(nextCourses);
          setRequests(nextRequests);
        }
      } catch (error) {
        if (!cancelled) {
          setCoursesError(firebaseErrorMessage(error, 'Courses could not be loaded.'));
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  function updateField<K extends keyof UploadFormState>(key: K, value: UploadFormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) {
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSaveError('');
    setCreatedId('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const course = courses.find((item) => item.id === form.courseId);
    if (!course) {
      setSaveError('Select a valid course before sharing notes.');
      return;
    }

    setSaving(true);
    try {
      const noteId = await createNote({
        courseId: course.id,
        courseCode: course.code,
        professor: form.professor,
        section: form.section,
        lectureDate: form.lectureDate,
        topic: form.topic,
        summary: form.summary,
        topicsCovered: parseTopics(form.topicsCovered),
        content: form.content,
        missingExplanation: form.missingExplanation,
        classExample: form.classExample,
        keyTakeaways: form.keyTakeaways,
      });
      setCreatedId(noteId);
      setForm(initialForm);
    } catch (error) {
      setSaveError(firebaseErrorMessage(error, 'The notes could not be saved. Your form entries are still here.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="upload-page">
      <section className="upload-hero" aria-labelledby="upload-heading">
        <p className="page-kicker">Contribute to your class</p>
        <h1 id="upload-heading">Upload notes</h1>
        <p>
          Share notes from a lecture with other students. A clear summary and topic list help
          classmates compare submissions for the same missed lecture.
        </p>
      </section>

      {createdId ? (
        <div className="form-alert form-alert-success" role="status">
          <p>Your notes were shared successfully and will appear in Find Notes.</p>
          <p>
            <Link to={`/notes/${createdId}`}>View the newly submitted note</Link>
          </p>
        </div>
      ) : null}

      <form className="upload-form" onSubmit={(event) => void handleSubmit(event)} noValidate>
        {coursesError ? (
          <div className="form-alert form-alert-error" role="alert">
            <p>{coursesError}</p>
          </div>
        ) : null}

        {saveError ? (
          <div className="form-alert form-alert-error" role="alert">
            <p>{saveError}</p>
          </div>
        ) : null}

        <section className="form-section" aria-labelledby="lecture-details-heading">
          <h2 id="lecture-details-heading">Lecture details</h2>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="upload-course">Course</label>
              <select
                id="upload-course"
                value={form.courseId}
                aria-invalid={Boolean(errors.courseId)}
                aria-describedby={errors.courseId ? 'upload-course-error' : undefined}
                onChange={(event) => {
                  const courseId = event.target.value;
                  const course = courses.find((item) => item.id === courseId);
                  setForm((current) => ({
                    ...current,
                    courseId,
                    professor: current.professor || course?.professor || '',
                    section: current.section || course?.section || '',
                  }));
                }}
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} · {course.name}
                  </option>
                ))}
              </select>
              {errors.courseId ? (
                <p className="field-error" id="upload-course-error">
                  {errors.courseId}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="upload-date">Lecture date</label>
              <input
                id="upload-date"
                type="date"
                value={form.lectureDate}
                aria-invalid={Boolean(errors.lectureDate)}
                aria-describedby={errors.lectureDate ? 'upload-date-error' : undefined}
                onChange={(event) => updateField('lectureDate', event.target.value)}
              />
              {errors.lectureDate ? (
                <p className="field-error" id="upload-date-error">
                  {errors.lectureDate}
                </p>
              ) : null}
            </div>
          </div>

          <div className="form-grid">
            <div className="field">
              <label htmlFor="upload-professor">Professor</label>
              <input
                id="upload-professor"
                type="text"
                value={form.professor}
                aria-invalid={Boolean(errors.professor)}
                aria-describedby={errors.professor ? 'upload-professor-error' : undefined}
                onChange={(event) => updateField('professor', event.target.value)}
              />
              {errors.professor ? (
                <p className="field-error" id="upload-professor-error">
                  {errors.professor}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="upload-section">Section</label>
              <input
                id="upload-section"
                type="text"
                value={form.section}
                placeholder="001"
                aria-invalid={Boolean(errors.section)}
                aria-describedby={errors.section ? 'upload-section-error' : undefined}
                onChange={(event) => updateField('section', event.target.value)}
              />
              {errors.section ? (
                <p className="field-error" id="upload-section-error">
                  {errors.section}
                </p>
              ) : null}
            </div>
          </div>

          <div className="field">
            <label htmlFor="upload-topic">Lecture topic</label>
            <input
              id="upload-topic"
              type="text"
              value={form.topic}
              placeholder="What was the lecture about?"
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={errors.topic ? 'upload-topic-error' : undefined}
              onChange={(event) => updateField('topic', event.target.value)}
            />
            {errors.topic ? (
              <p className="field-error" id="upload-topic-error">
                {errors.topic}
              </p>
            ) : null}
          </div>
        </section>

        <section className="form-section" aria-labelledby="comparison-heading">
          <h2 id="comparison-heading">Summary for comparison</h2>
          <p className="field-hint">
            These fields appear on Find Notes so classmates can understand each submission without opening every note.
          </p>
          <div className="field">
            <label htmlFor="upload-summary">Short summary</label>
            <textarea
              id="upload-summary"
              value={form.summary}
              rows={3}
              aria-invalid={Boolean(errors.summary)}
              aria-describedby={errors.summary ? 'upload-summary-error' : undefined}
              onChange={(event) => updateField('summary', event.target.value)}
            />
            {errors.summary ? (
              <p className="field-error" id="upload-summary-error">
                {errors.summary}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="upload-topics">Topics covered</label>
            <input
              id="upload-topics"
              type="text"
              value={form.topicsCovered}
              placeholder="Separate topics with commas"
              aria-invalid={Boolean(errors.topicsCovered)}
              aria-describedby={errors.topicsCovered ? 'upload-topics-error' : 'upload-topics-hint'}
              onChange={(event) => updateField('topicsCovered', event.target.value)}
            />
            <p className="field-hint" id="upload-topics-hint">
              Example: SN1 mechanism, stereochemistry, solvent effects
            </p>
            {errors.topicsCovered ? (
              <p className="field-error" id="upload-topics-error">
                {errors.topicsCovered}
              </p>
            ) : null}
          </div>
        </section>

        <section className="form-section" aria-labelledby="content-heading">
          <h2 id="content-heading">Notes content</h2>
          <div className="field">
            <label htmlFor="upload-content">Paste notes</label>
            <textarea
              id="upload-content"
              value={form.content}
              rows={10}
              aria-invalid={Boolean(errors.content)}
              aria-describedby={errors.content ? 'upload-content-error' : undefined}
              onChange={(event) => updateField('content', event.target.value)}
            />
            {errors.content ? (
              <p className="field-error" id="upload-content-error">
                {errors.content}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="upload-missing">Explanations missing from lecture slides (optional)</label>
            <textarea
              id="upload-missing"
              value={form.missingExplanation}
              rows={4}
              onChange={(event) => updateField('missingExplanation', event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="upload-example">Examples from class (optional)</label>
            <textarea
              id="upload-example"
              value={form.classExample}
              rows={4}
              onChange={(event) => updateField('classExample', event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="upload-takeaways">Key takeaways (optional)</label>
            <textarea
              id="upload-takeaways"
              value={form.keyTakeaways}
              rows={3}
              onChange={(event) => updateField('keyTakeaways', event.target.value)}
            />
          </div>

          <div className="scope-note">
            <strong>File uploads are outside the implemented scope</strong>
            <p>
              The original prototype included PDF, Word, and image uploads. This version stores pasted
              notes in Firestore and does not use Firebase Storage, so files are not accepted or simulated.
            </p>
          </div>
        </section>

        <section className="form-section" aria-labelledby="share-heading">
          <h2 id="share-heading">Sharing confirmation</h2>
          <div className="checkbox-row">
            <input
              id="upload-confirm"
              type="checkbox"
              checked={form.confirmed}
              aria-invalid={Boolean(errors.confirmed)}
              aria-describedby={errors.confirmed ? 'upload-confirm-error' : undefined}
              onChange={(event) => updateField('confirmed', event.target.checked)}
            />
            <label htmlFor="upload-confirm">These are my own notes and may be shared with classmates.</label>
          </div>
          {errors.confirmed ? (
            <p className="field-error" id="upload-confirm-error">
              {errors.confirmed}
            </p>
          ) : null}

          <div>
            <button type="submit" className="button button-teal" disabled={saving}>
              {saving ? 'Saving notes…' : 'Share notes'}
            </button>
          </div>
        </section>
      </form>

      {requests.length > 0 ? (
        <aside className="open-requests-aside" aria-labelledby="upload-requests-heading">
          <h2 id="upload-requests-heading">Open requests from classmates</h2>
          <ul>
            {requests.map((request) => (
              <li key={request.id}>
                {request.courseCode}: {request.topic} ({formatLectureDate(request.lectureDate)})
                {request.isDemo ? ' — fictional demo request' : ''}
              </li>
            ))}
          </ul>
        </aside>
      ) : null}
    </div>
  );
}
