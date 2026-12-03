"use client"
import { useState } from "react";
import { Montserrat } from "next/font/google";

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
            marginTop: "30px",
            marginBottom: "30px",
            display: "flex",
            flexFlow: "row wrap"
        }}>
            <span style={{
                fontWeight: 600,
                fontSize: "0.7em",
                marginBottom: "10px",
                color: "var(--dusty-purple)"
            }}>MULTIPLE CHOICE</span>
            <input id={qID.toString().concat("title")} type="text" value={formState[qID].title} onChange={e => {
                let tempFormState = formState.slice();
                tempFormState[qID].title = e.target.value;
                updateFormState(tempFormState);
            }} style={{
                fontSize: "1.1em",
                width: "100%",
                fontWeight: "500"
            }} className={montserrat.className} />
            {formState[qID].type == "multiple choice" ?
                <div>
                    {formState[qID].options.map((i, n) => {
                        return (
                            <div key={n}>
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
                                <input type="text" id={qID.toString().concat(n.toString().concat("text"))} value={i} onChange={e => {
                                    let tempFormState = formState.slice();
                                    tempFormState[qID].options[n] = e.target.value;
                                    updateFormState(tempFormState);
                                }} style={{
                                    fontSize: "1em"
                                }} className={montserrat.className} />
                            </div>
                        );
                    })}
                    <button style={{
                        float: "left"
                    }} className={montserrat.className} onClick={() => {
                        let tempFormState = formState.slice();
                        tempFormState[qID].options.push("Option " + (tempFormState[qID].options.length + 1));
                        updateFormState(tempFormState);
                    }}>+ Option</button>
                </div>
            : null}
        </div>
    );
}

export default function New() {
    const [formState, updateFormState] = useState([
        {
            "title": "What is the best number?",
            "type": "multiple choice",
            "options": ["1", "2", "7", "12"],
            "answers": [2]
        }
    ]);

    return (
        <>
            <Question qID={0} formState={formState} updateFormState={updateFormState} />
        </>
    );
}