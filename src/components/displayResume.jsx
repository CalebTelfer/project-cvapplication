import '../styles/displayResume.css'

function DisplayResume() {
    return (
        <>
        <div className='resume-container'>
            <div className="flex-col">
                <h1>Caleb Telfer</h1>
                <h2>Job Title</h2>

                <div className="flex underline gap-1">
                    <h3>Email@gmail.com</h3>
                    <h3>519-318-1328</h3>
                </div>
            </div>
            <div className='flex-col'>
                <div></div>
                <div></div>
            </div>
        </div>
        </>
    )
}

export default DisplayResume