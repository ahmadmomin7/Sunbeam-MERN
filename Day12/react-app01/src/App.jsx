import './App.css'
import Course from './components/Course'
import Footer from './components/Footer'
import Person from './components/Person'
import Header from './components/Header'
export default function App() {
  return (
    <div>
      <header/>
      <main>
        
      <Course title={"React"} duration={40} fees={5000}/>
      <Person />
      <h1>Hello World!</h1>
      <p>My name is Ahmad </p>
      </main>
      <Footer/>
    </div>

  )

 
}

