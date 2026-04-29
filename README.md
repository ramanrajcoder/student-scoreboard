# Student Scoreboard

A React + Vite application for managing student scores.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # App title & tagline
│   ├── AddStudentForm.jsx  # Form to register new students
│   ├── StudentTable.jsx    # Stats bar + table wrapper
│   └── StudentRow.jsx      # Individual student row (reusable)
├── App.jsx                 # Root component — holds all state
├── main.jsx                # React entry point
└── index.css               # Pure CSS styles (no Tailwind)
```

## Features

- View all students with name, score, and pass/fail status
- Add new students via the register form
- Update individual scores inline and save
- Stats bar: total students, passed count, average score
- Pass threshold: score ≥ 40
