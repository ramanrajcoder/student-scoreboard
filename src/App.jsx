import { useState } from 'react'
import Header from './components/Header'
import AddStudentForm from './components/AddStudentForm'
import StudentTable from './components/StudentTable'
import './App.css'

const initialStudents = [
  { id: 1, name: 'Aman',  score: 78 },
  { id: 2, name: 'Riya',  score: 45 },
  { id: 3, name: 'Karan', score: 90 },
  { id: 4, name: 'Neha',  score: 32 },
]

function App() {
  const [students, setStudents] = useState(initialStudents)

  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    }
    setStudents(prev => [...prev, newStudent])
  }

  const updateScore = (id, newScore) => {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: Number(newScore) } : s)
    )
  }

  const total  = students.length
  const passed = students.filter(s => s.score >= 40).length
  const avg    = total ? Math.round(students.reduce((a, s) => a + s.score, 0) / total) : 0

  return (
    <div className="app">
      <Header />

      <div className="app-divider" />

      <AddStudentForm onAdd={addStudent} />

      <div className="stats-section">
        <div className="stat-card">
          <span className="stat-label">TOTAL</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">PASSED</span>
          <span className="stat-value">{passed}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">AVG SCORE</span>
          <span className="stat-value">{avg}</span>
        </div>
      </div>

      <StudentTable
        students={students}
        onUpdateScore={updateScore}
      />

      <footer className="app-footer">ACADEMIC TERMINAL · SECURE SESSION</footer>
    </div>
  )
}

export default App
