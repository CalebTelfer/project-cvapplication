import InputComponent from "./inputComponent"
import { useState } from "react";
import "../styles/inputDetails.css"
import DisplayResume from "./displayResume";

function InputDetails({resumeData, setResumeData}) {
    const [workPopup, setWorkPopup] = useState(false);
    const [eduPopup, setEduPopup] = useState(false);
    const [entryName, setEntryName] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [details, setDetails] = useState("");

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNum, setPhoneNum] = useState("");

    const showWorkPopup = () => {
        setWorkPopup(true);
    }

    const showEduPopup = () => {
        setEduPopup(true);
    }


    const newWorkEntry = (e) => {
        e.preventDefault();
        const entry = {
            title: entryName,
            start: startDate,
            end: endDate,
            info: details
        }

        setResumeData({
            ...resumeData,
            workEntries: [...resumeData.workEntries, entry],
            eduEntries: [...resumeData.eduEntries]
          });

        setWorkPopup(false);
    }


    const newEduEntry = (e) => {
        e.preventDefault();
        const entry = {
            title: entryName,
            start: startDate,
            end: endDate,
            info: details
        }

        setResumeData({
            ...resumeData,
            workEntries: [...resumeData.workEntries],
            eduEntries: [...resumeData.eduEntries, entry]
          });

        setEduPopup(false);
    }

    const submitForm = (e) => {
        e.preventDefault();
        setResumeData({
            fullName: fullName,
            email: email,
            phone: phoneNum,
            workEntries: [...resumeData.workEntries],
            eduEntries: [...resumeData.eduEntries]
        })
    }

    return (
        <>
            <form onSubmit={submitForm}>
                <div className='appContainer'>
                    <h1 className='fully-centered'>Resume Generator</h1>
                    <InputComponent title="Full Name" inputType="text" id="fName" value={fullName} onChange={(e) => {setFullName(e.target.value)}}/>
                    <InputComponent title="E-Mail" inputType="email" id="email" value={email} onChange={(e) => {setEmail(e.target.value)}}/>
                    <InputComponent title="Phone #" inputType="tel" id="phoneNum" value={phoneNum} onChange={(e) => {setPhoneNum(e.target.value)}}/>

                    <div className="fully-centered">
                        <h2>Work Experience</h2>
                        <button id="workButton" onClick={showWorkPopup}>Create New</button>
                    </div>

                    <div className="fully-centered">
                        <h2>Education</h2>
                        <button id="eduButton" onClick={showEduPopup}>Create New</button>
                    </div>

                    <div className="fully-centered">
                        <button type="submit" style={{marginTop: "2rem"}}>Submit</button>
                    </div>
                </div>
            </form>


            {workPopup && (
            <div className="popupContainer fully-centered">
                <h1>New Entry</h1>

                    <form onSubmit={newWorkEntry}>
                        <InputComponent title="Entry Name" inputType="text" id="companyName" value={entryName} onChange={(e) => {setEntryName(e.target.value)}}/>

                        <InputComponent title="Start" inputType="date" id="startDate" value={startDate} onChange={(e) => {setStartDate(e.target.value)}}/>
                        <InputComponent title="End" inputType="date" id="endDate" value={endDate} onChange={(e) => {setEndDate(e.target.value)}}/>

                        <InputComponent title="Details" inputType="text" id="details" value={details} onChange={(e) => {setDetails(e.target.value)}}/>
                        <button type="submit" style={{marginTop: "2rem"}} className="submit-entry">Submit</button>
                    </form>
            </div>
        )}

            {eduPopup && (
            <div className="popupContainer fully-centered">
                <h1>New Entry</h1>

                    <form onSubmit={newEduEntry}>
                        <InputComponent title="Entry Name" inputType="text" id="companyName" value={entryName} onChange={(e) => {setEntryName(e.target.value)}}/>

                        <InputComponent title="Start" inputType="date" id="startDate" value={startDate} onChange={(e) => {setStartDate(e.target.value)}}/>
                        <InputComponent title="End" inputType="date" id="endDate" value={endDate} onChange={(e) => {setEndDate(e.target.value)}}/>

                        <InputComponent title="Details" inputType="text" id="details" value={details} onChange={(e) => {setDetails(e.target.value)}}/>
                        <button type="submit" style={{marginTop: "2rem"}} className="submit-entry">Submit</button>
                    </form>
            </div>
        )}
        </>
    )
}

export default InputDetails