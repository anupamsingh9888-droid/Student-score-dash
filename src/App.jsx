import { useState } from 'react'
import Header from './components/Header'
import StudentTable from './components/StudentTable'
import AddStudentForm from './components/AddStudentForm'
import './style.css'

function App() {

  // storing all students data here
  const [students, setStudents] = useState([
    { id: 1, name: 'Anupam Singh', score: 92 },
    { id: 2, name: 'Priya Prajapati', score: 93 },
    { id: 3, name: 'Rahul Verma', score: 30 },
  ])

  // this function adds a new student to the list
  function addStudent(name, score) {
    const newStudent = {
      id: students.length + 1,
      name: name,
      score: score,
    }
    setStudents([...students, newStudent])
  }

  // this function updates the score of a student
  function updateScore(id, newScore) {
    setStudents(students.map(student => {
      if (student.id === id) {
        return { ...student, score: Number(newScore) }
      }
      return student
    }))
  }

  return (
    <div className="app">
      <Header />
      <StudentTable students={students} updateScore={updateScore} />
      <AddStudentForm addStudent={addStudent} />
    </div>
  )
}

export default App
