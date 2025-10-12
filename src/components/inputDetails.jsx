import InputComponent from "./inputComponent"
import { useState } from "react";
import "../styles/inputDetails.css"

function InputDetails() {
    const [showPopup, setShowPopup] = useState(false);

    const showThePopup = () => {
        setShowPopup(true);
    }

    const newEntry = () => {
        setShowPopup(false);
    }


    return (
        <>
            <div className='appContainer'>
                <h1 className='fully-centered'>Resume Generator</h1>
                <InputComponent title="Full Name" inputType="text" id="fName"/>
                <InputComponent title="E-Mail" inputType="email" id="email"/>
                <InputComponent title="Phone #" inputType="tel" id="phoneNum"/>

                <div className="fully-centered">
                    <h2>Work Experience</h2>
                    <button id="workButton" onClick={showThePopup}>Create New</button>
                </div>

                <div className="fully-centered">
                    <h2>Education</h2>
                    <button id="eduButton" onClick={showThePopup}>Create New</button>
                </div>

                <div className="fully-centered">
                    <button type="submit" style={{marginTop: "2rem"}}>Submit</button>
                </div>
            </div>


            {showPopup && (
            <div className="popupContainer fully-centered">
                <h1>New Entry</h1>

                <InputComponent title="Entry Name" inputType="text" id="companyName"/>

                <InputComponent title="Start" inputType="date" id="startDate"/>
                <InputComponent title="End" inputType="date" id="endDate"/>

                <InputComponent title="Details" inputType="text" id="details"/>

                <button type="submit" style={{marginTop: "2rem"}} className="submit-entry" onClick={newEntry}>Submit</button>
            </div>
        )}
        </>
    )
}

export default InputDetails