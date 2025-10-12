import '../styles/displayResume.css'
import ResumeDataBlock from './resumeDataBlock'

function DisplayResume({fullName, email, phone, workEntries, eduEntries}) {
    return (
        <>
        <div className='resume-container'>
            <div className="flex-col flex-center">
                <h1>{fullName}</h1>

                <div className="flex gap-1">
                    <h3>{email}</h3>
                    <h3>{phone}</h3>
                </div>
            </div>



            <div className='flex-col' style={{padding: "2rem 0"}}>
                <h2 className='topline underline'>Work Experience</h2>
                {workEntries.map((item, index) => (
                    <ResumeDataBlock
                        key={index}
                        duration={`${item.start} - ${item.end}`}
                        entry={item.title}
                        desc={item.info}
                    />
                ))}

                <div className='underline'></div>

                <h2 className='underline'>Education</h2>
                {eduEntries.map((item, index) => (
                    <ResumeDataBlock
                        key={index}
                        duration={`${item.start} - ${item.end}`}
                        entry={item.title}
                        desc={item.info}
                    />
                ))}

                <div className='underline'></div>

            </div>
        </div>
        </>
    )
}

export default DisplayResume