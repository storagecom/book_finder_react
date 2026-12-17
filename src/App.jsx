import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import SemesterCard from './components/SemesterCard.jsx';
import ResultSummary from './components/ResultSummary.jsx';
import { newSemester } from './grades.js';

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem('semesters'));
    if (Array.isArray(saved) && saved.length) return saved;
  } catch { /* ignore unreadable data */ }
  return [newSemester()];
}

export default function App() {
  const [semesters, setSemesters] = useState(load);

  useEffect(() => {
    try { localStorage.setItem('semesters', JSON.stringify(semesters)); } catch { /* storage unavailable */ }
  }, [semesters]);

  const updateCourses = (id, courses) =>
    setSemesters(semesters.map(s => (s.id === id ? { ...s, courses } : s)));

  return (
    <main>
      <Header />
      <ResultSummary semesters={semesters} />
      {semesters.map((s, i) => (
        <SemesterCard
          key={s.id}
          number={i + 1}
          courses={s.courses}
          onChange={courses => updateCourses(s.id, courses)}
          onRemove={semesters.length > 1 ? () => setSemesters(semesters.filter(x => x.id !== s.id)) : null}
        />
      ))}
      <button className="primary" onClick={() => setSemesters([...semesters, newSemester()])}>Add semester</button>
    </main>
  );
}
