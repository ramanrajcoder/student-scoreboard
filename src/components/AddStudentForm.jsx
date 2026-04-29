import { useState } from 'react'
import './AddStudentForm.css'

function AddStudentForm({ onAdd }) {
  const [name, setName]   = useState('')
  const [score, setScore] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    const num     = Number(score)
    if (!trimmed || isNaN(num) || num < 0 || num > 100) return
    onAdd(trimmed, num)
    setName('')
    setScore('')
  }

  return (
    <div className="form-section">
      <div className="form-section-header">
        <span className="form-label">REGISTER STUDENT</span>
        <span className="form-right">NEW ENTRY</span>
      </div>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="form-input"
          type="text"
          placeholder="Student name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="form-input"
          type="number"
          placeholder="Score (0-100)"
          value={score}
          min="0"
          max="100"
          onChange={e => setScore(e.target.value)}
        />
        <button className="form-add-btn" type="submit">+ ADD</button>
      </form>
    </div>
  )
}

export default AddStudentForm
