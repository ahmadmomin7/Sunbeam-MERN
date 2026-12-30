import AhmadImg from '../assets/Ahmad.jpeg'
import Course from './Course'

export default function Person() {
     const name = "Ahmad Momin"
    const age = 20
    const addr = "Pune"
    return <div>
        <div>
            <img src={AhmadImg} width={120}/>
            <h4>{name.toUpperCase()}</h4>
            Age: {age + 1}<br/>
            Address: {addr}
            <hr/>
            <Course title="MERN Full Stack" duration={80} fees={14000.0}/>
            <Course title="Java Full Stack" duration={120} fees={18000.0}/>
            <Course title="Agentic AI" duration={60} fees={12000.0}/>
            <Course title="Device Drivers" duration={150} fees={24000.0}/>
        </div>
    </div>
}