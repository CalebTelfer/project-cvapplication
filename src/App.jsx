import { useState } from 'react'
import './App.css'
import EducationDetails from './components/educationDetails'
import PersonalDetails from './components/personalDetails'
import WorkExperience from './components/workExperience'
import DisplayResume from './components/displayResume'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='appContainer'>
      <h1 className='fully-centered'>Resume Generator</h1>
      <EducationDetails/>
      <PersonalDetails/>
      <WorkExperience/>
    </div>

    <DisplayResume/>

    </>
  )
}

export default App
