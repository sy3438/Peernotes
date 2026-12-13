import { Search } from 'lucide-react';
import type { NoteFilters } from '../types';

interface SearchFiltersProps {
  filters: NoteFilters;
  courses: string[];
  professors: string[];
  sections: string[];
  onChange: (filters: NoteFilters) => void;
  onClear: () => void;
}

export function SearchFilters({
  filters,
  courses,
  professors,
  sections,
  onChange,
  onClear,
}: SearchFiltersProps) {
  return (
    <form
      className="search-panel"
      onSubmit={(event) => {
        event.preventDefault();
      }}
    >
      <div className="field">
        <label htmlFor="note-search">Search</label>
        <div className="search-row">
          <Search size={18} aria-hidden="true" />
          <input
            id="note-search"
            type="search"
            value={filters.query}
            placeholder="Search by topic, course, or keywords"
            onChange={(event) => onChange({ ...filters, query: event.target.value })}
          />
        </div>
      </div>

      <div className="filter-grid">
        <div className="field">
          <label htmlFor="course-filter">Course</label>
          <select
            id="course-filter"
            value={filters.courseCode}
            onChange={(event) => onChange({ ...filters, courseCode: event.target.value })}
          >
            <option value="">All courses</option>
            {courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="professor-filter">Professor</label>
          <select
            id="professor-filter"
            value={filters.professor}
            onChange={(event) => onChange({ ...filters, professor: event.target.value })}
          >
            <option value="">All professors</option>
            {professors.map((professor) => (
              <option key={professor} value={professor}>
                {professor}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="date-filter">Lecture date</label>
          <input
            id="date-filter"
            type="date"
            value={filters.lectureDate}
            onChange={(event) => onChange({ ...filters, lectureDate: event.target.value })}
          />
        </div>

        <div className="field">
          <label htmlFor="section-filter">Section</label>
          <select
            id="section-filter"
            value={filters.section}
            onChange={(event) => onChange({ ...filters, section: event.target.value })}
          >
            <option value="">All sections</option>
            {sections.map((section) => (
              <option key={section} value={section}>
                Section {section}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-actions">
        <p className="field-hint">Filters can be combined with search.</p>
        <button type="button" className="button button-secondary" onClick={onClear}>
          Clear filters
        </button>
      </div>
    </form>
  );
}
