import './App.css'
import Course from './components/Course'
import Person from './components/Person'

export default function App() {
  return (
    <div>
      <Course title={"React"} duration={40} fees={5000}/>
      <Person />
      <h1>Hello World!</h1>
      <p>My name is Ahmad </p>
    </div>
  )

 
}

