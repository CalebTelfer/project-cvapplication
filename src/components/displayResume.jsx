import '../styles/displayResume.css'
import ResumeDataBlock from './resumeDataBlock'

function DisplayResume() {
    return (
        <>
        <div className='resume-container'>
            <div className="flex-col flex-center">
                <h1>Caleb Telfer</h1>
                <h2>Job Title</h2>

                <div className="flex gap-1">
                    <h3>Email@gmail.com</h3>
                    <h3>519-318-1328</h3>
                </div>
            </div>



            <div className='flex-col' style={{padding: "2rem 0"}}>
                <h2 className='topline underline'>Work Experience</h2>

                <ResumeDataBlock duration="Jun 2024 - March 2025" entry="Company" desc="Job duties included doing this, doing a bit of that, and some more of this, and that."/>

                <ResumeDataBlock duration="Jun 2024 - March 2025" entry="Company" desc="Job duties included doing this, doing a bit of that, and some more of this, and that."/>


                <div className='underline'></div>

                <h2 className='underline'>Education</h2>

                <ResumeDataBlock duration="Jun 2024 - March 2025" entry="School" desc="School duties included doing this, doing a bit of that, and some more of this, and that."/>
                
                <ResumeDataBlock duration="Jun 2024 - March 2025" entry="School" desc="School duties included doing this, doing a bit of that, and some more of this, and that."/>

                <div className='underline'></div>

            </div>
        </div>
        </>
    )
}

export default DisplayResume