import { useState } from 'react'

// AddStudentForm component - form to add new student
function AddStudentForm({ addStudent }) {

  // storing form input values
  const [name, setName] = useState('')
  const [score, setScore] = useState('')

  // when form is submitted
  function handleSubmit(e) {
    e.preventDefault() // stop page from refreshing

    // simple validation
    if (name === '' || score === '') {
      alert('Please fill in all fields!')
      return
    }

    // call the addStudent function from App.jsx
    addStudent(name, Number(score))

    // clear the form after adding
    setName('')
    setScore('')
  }

  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name:</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Score:</label>
          <input
            type="number"
            placeholder="Enter score (0-100)"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>
        <button type="submit" className="add-btn">Add Student</button>
      </form>
    </div>
  )
}

export default AddStudentForm
