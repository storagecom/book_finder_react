export const POINTS = { O: 10, 'A+': 9, A: 8, 'B+': 7, B: 6, C: 5, P: 4, F: 0 };

export const newCourse = () => ({ id: crypto.randomUUID(), name: '', credits: 3, grade: 'A' });
export const newSemester = () => ({ id: crypto.randomUUID(), courses: [newCourse()] });

export function gpa(courses) {
  const credits = courses.reduce((sum, c) => sum + Number(c.credits), 0);
  const points = courses.reduce((sum, c) => sum + Number(c.credits) * POINTS[c.grade], 0);
  return credits ? points / credits : 0;
}
