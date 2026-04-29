import StudentRow from './StudentRow'
import './StudentTable.css'

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-section">
      <div className="table-section-header">
        <span className="table-label">STUDENT RECORDS</span>
        <span className="table-right">{students.length} entries</span>
      </div>
      <div className="table-col-header">
        <span>NAME</span>
        <span>SCORE</span>
        <span>STATUS</span>
        <span>UPDATE</span>
      </div>
      <div className="table-body">
        {students.map(student => (
          <StudentRow
            key={student.id}
            student={student}
            onUpdateScore={onUpdateScore}
          />
        ))}
      </div>
    </div>
  )
}

export default StudentTable
