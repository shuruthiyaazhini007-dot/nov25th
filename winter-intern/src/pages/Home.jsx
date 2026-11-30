import Students from '../components/Students'
import { Button } from '../components/ui/Button'

const Home = () => {
  const name = 'Varchala'
  const age = 19

  return (
    <div className="flex flex-col items-center gap-4 p-5">
      <h1>Home Page</h1>
      <h2>Welcome {name}</h2>
      <p>Age: {age}</p>
      <Students name={name} age={age} />
      <Button variant="default">Default</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  )
}

export default Home