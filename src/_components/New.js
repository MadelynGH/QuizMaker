"use client"
import { useState } from "react";
import { Montserrat } from "next/font/google";
import styles from "./New.module.css";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

function Question({ formState, updateFormState, qID }) {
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
            <span style={{
                fontWeight: 600,
                fontSize: "0.7em",
                marginBottom: "10px",
                color: "var(--dusty-purple)"
            }}>{formState[qID].type == "multiple choice" ? "MULTIPLE CHOICE" : "TRUE/FALSE"}</span>
            <input id={qID.toString().concat("title")} type="text" value={formState[qID].title} onChange={e => {
                let tempFormState = formState.slice();
                tempFormState[qID].title = e.target.value;
                updateFormState(tempFormState);
            }} style={{
                fontSize: "1.1em",
                width: "100%",
                fontWeight: "500",
                marginBottom: "15px"
            }} className={montserrat.className} />
            {formState[qID].type == "multiple choice" || formState[qID].type == "true/false" ?
                <div>
                    {formState[qID].options.map((i, n) => {
                        return (
                            <div key={n} style={{
                                display: "flex",
                                flexFlow: "row wrap",
                                alignItems: "center",
                                marginBottom: "15px"
                            }}>
                                <input type="checkbox" id={qID.toString().concat(n.toString().concat("checkbox"))} value={n} checked={formState[qID].answers.includes(n)} onChange={e => {
                                    let tempFormState = formState.slice();
                                    if (tempFormState[qID].answers.includes(n)) {
                                        if (e.target.checked == false) {
                                            tempFormState[qID].answers.splice(formState[qID].answers.findIndex(thing => thing == n), 1);
                                        }
                                    } else {
                                        if (e.target.checked == true) {
                                            tempFormState[qID].answers.push(n)
                                        }
                                    }
                                    updateFormState(tempFormState);
                                }} />
                                {formState[qID].type == "true/false" ?
                                    <label htmlFor={qID.toString().concat(n.toString().concat("checkbox"))}>{i}</label>
                                :
                                    <input type="text" id={qID.toString().concat(n.toString().concat("text"))} value={i} onChange={e => {
                                        let tempFormState = formState.slice();
                                        tempFormState[qID].options[n] = e.target.value;
                                        updateFormState(tempFormState);
                                    }} style={{
                                        fontSize: "1em"
                                    }} className={montserrat.className} />
                                }
                            </div>
                        );
                    })}
                    {formState[qID].type == "multiple choice" ? <button style={{
                        float: "left"
                    }} className={montserrat.className} onClick={() => {
                        let tempFormState = formState.slice();
                        tempFormState[qID].options.push("Option " + (tempFormState[qID].options.length + 1));
                        updateFormState(tempFormState);
                    }}>+ Option</button> : null}
                </div>
            : null}
        </div>
    );
}

export default function New() {
    const [formState, updateFormState] = useState([]);
    const [dropdownState, updateDropdownState] = useState(false);

    return (
        <>
            {formState.map((i, n) => <Question key={n} qID={n} formState={formState} updateFormState={updateFormState} />)}
            {/* <button className={montserrat.className} onClick={() => {
                let tempFormState = formState.slice();
                tempFormState.push({
                    title: "Question " + (tempFormState.length + 1),
                    type: "multiple choice",
                    options: ["Option 1"],
                    answers: []
                });
                updateFormState(tempFormState);
            }} style={{
                width: "30vw",
                boxSizing: "content-box"
            }}>+ Question</button> */}
            <div onMouseLeave={() => updateDropdownState(false)} style={{
                width: "35vw",
                marginLeft: "auto",
                marginRight: "auto"
            }}>
                <button className={`${montserrat.className} ${styles.dropDownMenu}`} onMouseEnter={() => updateDropdownState(true)}><span style={{
                    float: "left",
                    transform: dropdownState ? "none" : "scale(-1, -1)"
                }}>⌃</span>+ Question</button>
                <div style={{
                    border: "1px solid var(--dusty-purple)",
                    width: "100%",
                    // display: dropdownState ? "block" : "none",
                    transform: dropdownState ? "none" : "scaleY(0)",
                    transitionDuration: "0.3s",
                    transformOrigin: "top center"
                }}>
                    <button onClick={() => {
                        let tempFormState = formState.slice();
                        tempFormState.push({
                            title: "Question " + (tempFormState.length + 1),
                            type: "multiple choice",
                            options: ["Option 1"],
                            answers: []
                        });
                        updateFormState(tempFormState);
                    }} className={`${styles.dropDownButton} ${montserrat.className}`}>Multiple Choice</button>
                    <button onClick={() => {
                        let tempFormState = formState.slice();
                        tempFormState.push({
                            title: "Question " + (tempFormState.length + 1),
                            type: "true/false",
                            options: ["True", "False"],
                            answers: []
                        });
                        updateFormState(tempFormState);
                    }} className={`${styles.dropDownButton} ${montserrat.className}`}>True/False</button>
                </div>
            </div>
        </>
    );
}