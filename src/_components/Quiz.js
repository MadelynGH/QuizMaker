"use client"
import { useState } from "react";
import { Montserrat } from "next/font/google";
import styles from "./styles.module.css";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

function Question({ quizInfo, updateQuizInfo, qID, edit, takingState, updateTakingState }) {
    return (
        <div style={{
            boxShadow: "0px 0px 15px 1px var(--lighter-dusty-purple)",
            width: "30vw",
            padding: "30px",
            borderRadius: "20px",
            marginLeft: "auto",
            marginRight: "auto",
            marginTop: "50px",
            marginBottom: "50px",
            display: "flex",
            flexFlow: "row wrap"
        }}>
            <div style={{
                width: "100%",
                display: "flex",
                flexFlow: "row wrap",
                justifyContent: "space-between",
                marginBottom: "10px",
                alignItems: "center"
            }}>
                <span style={{
                    fontWeight: 600,
                    fontSize: "0.7em",
                    color: "var(--dusty-purple)"
                }}>{quizInfo[qID].type == "multiple choice" ? "MULTIPLE CHOICE" : "TRUE/FALSE"}</span>
                {edit ? <button className={`${montserrat.className} ${styles.plainButton}`} onClick={() => {
                    let confirmation = confirm('Are you sure you want to delete the question "' + quizInfo[qID].title + '"?');
                    if (confirmation) {
                        let tempFormState = quizInfo.slice();
                        tempFormState.splice(qID, 1);
                        updateQuizInfo(tempFormState);
                    }
                }}>🗑️</button> : null}
            </div>
            <input id={qID.toString().concat("title")} type="text" value={quizInfo[qID].title} onChange={e => {
                let tempFormState = quizInfo.slice();
                tempFormState[qID].title = e.target.value;
                updateQuizInfo(tempFormState);
            }} style={{
                fontSize: "1.1em",
                width: "100%",
                fontWeight: "500",
                marginBottom: "15px"
            }} className={montserrat.className} disabled={!edit} />
            {quizInfo[qID].type == "multiple choice" || quizInfo[qID].type == "true/false" ?
                <div>
                    {quizInfo[qID].options.map((i, n) => {
                        return (
                            <div key={n} style={{
                                display: "flex",
                                flexFlow: "row wrap",
                                alignItems: "center",
                                marginBottom: "15px"
                            }}>
                                <input type={"radio"} name={qID} id={qID.toString().concat(n.toString().concat("checkbox"))} value={n} checked={edit ? quizInfo[qID].answers.includes(n) : takingState[qID] == n} onChange={e => {
                                    if (edit) {
                                        let tempQuizInfo = quizInfo.slice();
                                        if (tempQuizInfo[qID].answers.includes(n)) {
                                            if (e.target.checked == false) {
                                                // tempQuizInfo[qID].answers.splice(quizInfo[qID].answers.findIndex(thing => thing == n), 1);
                                                tempQuizInfo[qID].answers = [];
                                            }
                                        } else {
                                            if (e.target.checked == true) {
                                                // tempQuizInfo[qID].answers.push(n);
                                                tempQuizInfo[qID].answers = [n];
                                            }
                                        }
                                        updateQuizInfo(tempQuizInfo);
                                    } else {
                                        let tempTakingState = takingState.slice();
                                        tempTakingState[qID] = n;
                                        updateTakingState(tempTakingState);
                                    }
                                }} />
                                {quizInfo[qID].type == "true/false" || edit == false ?
                                    <label htmlFor={qID.toString().concat(n.toString().concat("checkbox"))}>{i}</label>
                                :
                                    <input type="text" id={qID.toString().concat(n.toString().concat("text"))} value={i} onChange={e => {
                                        let tempFormState = quizInfo.slice();
                                        tempFormState[qID].options[n] = e.target.value;
                                        updateQuizInfo(tempFormState);
                                    }} style={{
                                        fontSize: "1em"
                                    }} className={montserrat.className} />
                                }
                            </div>
                        );
                    })}
                    {quizInfo[qID].type == "multiple choice" && edit ? <button style={{
                        float: "left"
                    }} className={montserrat.className} onClick={() => {
                        let tempFormState = quizInfo.slice();
                        tempFormState[qID].options.push("Option " + (tempFormState[qID].options.length + 1));
                        updateQuizInfo(tempFormState);
                    }}>+ Option</button> : null}
                </div>
            : null}
        </div>
    );
}

export default function Quiz({ quizName, updateQuizName, quizInfo, updateQuizInfo, edit, takingState, updateTakingState }) {
    const [dropdownState, updateDropdownState] = useState(false);

    return (
        <>
            <div style={{
                marginBottom: "20px"
            }}>
                {edit ? <><h3 style={{
                    display: "inline-block"
                }}><label htmlFor="quizName">Quiz Name:</label></h3>
                <input type="text" id="quizName" style={{
                    fontSize: "1.3em",
                    width: edit ? "default" : "fit-content"
                }} value={quizName} onChange={e => updateQuizName(e.target.value)} className={montserrat.className} /></> : 
                null}
            </div>
            
            {quizInfo.map((i, n) => <Question edit={edit} key={n} qID={n} quizInfo={quizInfo} updateQuizInfo={updateQuizInfo} takingState={takingState} updateTakingState={updateTakingState} />)}
            
            {edit ?
                <div onMouseLeave={() => updateDropdownState(false)} style={{
                    width: "35vw",
                    marginLeft: "auto",
                    marginRight: "auto",
                    marginBottom: "20px"
                }}>
                    <button className={`${montserrat.className} ${styles.dropDownMenu}`} onMouseEnter={() => updateDropdownState(true)}><span style={{
                        float: "left",
                        transform: dropdownState ? "none" : "scale(-1, -1)"
                    }}>⌃</span>+ Question</button>
                    <div style={{
                        border: "1px solid var(--dusty-purple)",
                        width: "100%",
                        transform: dropdownState ? "none" : "scaleY(0)",
                        transitionDuration: "0.3s",
                        transformOrigin: "top center"
                    }}>
                        <button onClick={() => {
                            let tempFormState = quizInfo.slice();
                            tempFormState.push({
                                title: "Question " + (tempFormState.length + 1),
                                type: "multiple choice",
                                options: ["Option 1"],
                                answers: []
                            });
                            updateQuizInfo(tempFormState);
                        }} className={`${styles.dropDownButton} ${montserrat.className}`}>Multiple Choice</button>
                        <button onClick={() => {
                            let tempFormState = quizInfo.slice();
                            tempFormState.push({
                                title: "Question " + (tempFormState.length + 1),
                                type: "true/false",
                                options: ["True", "False"],
                                answers: []
                            });
                            updateQuizInfo(tempFormState);
                        }} className={`${styles.dropDownButton} ${montserrat.className}`}>True/False</button>
                    </div>
                </div>
            : null}
        </>
    );
}