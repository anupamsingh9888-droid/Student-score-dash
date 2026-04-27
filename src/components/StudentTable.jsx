import StudentRow from './StudentRow'

// StudentTable component - shows all students in a table
function StudentTable({ students, updateScore }) {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Student Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Update Score</th>
          </tr>
        </thead>
        <tbody>
          {/* loop through all students and show each one */}
          {students.map((student, index) => (
            <StudentRow
              key={student.id}
              student={student}
              index={index + 1}
              updateScore={updateScore}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
