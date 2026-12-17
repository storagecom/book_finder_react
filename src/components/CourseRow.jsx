import { POINTS } from '../grades.js';

export default function CourseRow({ course, onChange, onRemove }) {
  const set = key => e => onChange({ ...course, [key]: e.target.value });
  return (
    <div className="row">
      <input aria-label="Course name" placeholder="Course name" value={course.name} onChange={set('name')} />
      <input aria-label="Credits" type="number" min="0" max="10" step="0.5" value={course.credits} onChange={set('credits')} />
      <select aria-label="Grade" value={course.grade} onChange={set('grade')}>
        {Object.keys(POINTS).map(g => <option key={g}>{g}</option>)}
      </select>
      <button aria-label="Remove course" onClick={onRemove}>×</button>
    </div>
  );
}
