import { useContext } from 'react'
import { StudentContext } from '../../StudentContext'

const Greetings = () => {
  const studentName = useContext(StudentContext)
  return <p>Greeting, {studentName}!</p>
}

export default Greetings
