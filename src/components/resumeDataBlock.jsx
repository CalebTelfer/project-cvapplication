function ResumeDataBlock({duration, entry, desc}) {
    return (
        <>
            <div className='flex'>
                <div>
                    <h3>Duration</h3>
                    <h4>{duration}</h4>
                </div>

                <div>
                    <h3>{entry}</h3>
                    <p>{desc}</p>
                </div>
            </div>
        </>
    )
}

export default ResumeDataBlock