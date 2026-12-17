import { gpa } from '../grades.js';

export default function ResultSummary({ semesters }) {
  const all = semesters.flatMap(s => s.courses);
  return (
    <section className="summary" aria-live="polite">
      <span>CGPA</span>
      <strong>{gpa(all).toFixed(2)}</strong>
    </section>
  );
}
