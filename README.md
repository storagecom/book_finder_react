# GPA and CGPA Calculator (React + Vite)

Calculates SGPA per semester and CGPA across semesters on a 10-point scale.

Live app: ADD-LINK

## Run
    npm install
    npm run dev

## Component structure
    App                holds the semesters state and saves it with useEffect
    ├── Header         title and instructions
    ├── ResultSummary  receives semesters, shows CGPA
    └── SemesterCard   receives courses and callbacks, shows SGPA
        └── CourseRow  receives one course, reports edits to its parent

State lives only in App. Data moves down as props; changes move up through callbacks.
SGPA and CGPA are calculated from state, so they are not stored separately.
