import { useState } from 'react'

// StudentRow component - shows one student per row
function StudentRow({ student, index, updateScore }) {

  // storing the new score input value
  const [newScore, setNewScore] = useState('')

  // check if student passed or failed
  const isPassed = student.score >= 40

  // when update button is clicked
  function handleUpdate() {
    if (newScore === '') {
      alert('Please enter a score first!')
      return
    }
    updateScore(student.id, newScore)
    setNewScore('') // clear input after update
  }

  return (
    <tr>
      <td>{index}</td>
      <td>{student.name}</td>
      <td>{student.score}</td>

      {/* show green for pass, red for fail */}
      <td>
        <span className={isPassed ? 'pass' : 'fail'}>
          {isPassed ? 'Pass' : 'Fail'}
        </span>
      </td>

      {/* input to update the score */}
      <td className="update-cell">
        <input
          type="number"
          placeholder="New score"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
        />
        <button onClick={handleUpdate}>Update</button>
      </td>
    </tr>
  )
}

export default StudentRow
