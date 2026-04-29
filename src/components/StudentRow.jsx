import { useState } from 'react'
import './StudentRow.css'

function StudentRow({ student, onUpdateScore }) {
  const [inputScore, setInputScore] = useState(student.score)
  const isPassing = student.score >= 40

  const handleSave = () => {
    const val = Number(inputScore)
    if (!isNaN(val) && val >= 0 && val <= 100) {
      onUpdateScore(student.id, val)
    }
  }

  return (
    <div className="student-row">
      <span className="row-name">{student.name}</span>
      <span className="row-score">{student.score}</span>
      <span>
        <span className={`status-badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          {isPassing ? 'PASS' : 'FAIL'}
        </span>
      </span>
      <div className="row-update">
        <input
          className="update-input"
          type="number"
          value={inputScore}
          min="0"
          max="100"
          onChange={e => setInputScore(e.target.value)}
        />
        <button className="save-btn" onClick={handleSave}>SAVE</button>
      </div>
    </div>
  )
}

export default StudentRow
