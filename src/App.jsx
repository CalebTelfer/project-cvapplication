import { useState } from 'react'
import './App.css'
import DisplayResume from './components/displayResume'
import InputDetails from './components/inputDetails'

function App() {
  const [resumeData, setResumeData] = useState({
    fullName: "",
    email: "",
    phone: "",
    workEntries: [],
    eduEntries: []
  });

  return (
    <>
    <InputDetails resumeData={resumeData} setResumeData={setResumeData}/>

    <DisplayResume fullName={resumeData.fullName} email={resumeData.email} phone={resumeData.phone} workEntries={resumeData.workEntries} eduEntries={resumeData.eduEntries}/>

    </>
  )
}

export default App
