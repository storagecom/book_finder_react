import CourseRow from './CourseRow.jsx';
import { gpa, newCourse } from '../grades.js';

export default function SemesterCard({ number, courses, onChange, onRemove }) {
  return (
    <section className="card">
      <h2>Semester {number}: SGPA {gpa(courses).toFixed(2)}</h2>
      {courses.map(c => (
        <CourseRow
          key={c.id}
          course={c}
          onChange={updated => onChange(courses.map(x => (x.id === c.id ? updated : x)))}
          onRemove={() => onChange(courses.filter(x => x.id !== c.id))}
        />
      ))}
      <button onClick={() => onChange([...courses, newCourse()])}>Add course</button>
      {onRemove && <button onClick={onRemove}>Remove semester</button>}
    </section>
  );
}
