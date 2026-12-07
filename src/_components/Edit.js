"use client"
import { useState, useEffect } from "react";
import { Montserrat } from "next/font/google";
import Quiz from "./Quiz.js";
import { useRouter, useParams } from "next/navigation";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

export default function New() {
    const params = useParams();
    const quizID = params.quizID;
    const [quizName, updateQuizName] = useState(null);
    const [quizInfo, updateQuizInfo] = useState(null);
    const router = useRouter();

    useEffect(() => {
        updateQuizName(Object.keys(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0]);
        updateQuizInfo(Object.values(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0]);
    }, []);

    return (
        (quizName != null && quizInfo != null ?
            <>
                <button onClick={() => {
                    let confirmation = confirm("Are you sure you want to return to the home screen? You will lose all unsaved edits.");
                    confirmation ? router.push("/") : null;
                }} style={{
                    padding: 0,
                    border: "none",
                    margin: 0,
                    position: "absolute",
                    top: "25px",
                    left: "25px",
                    fontSize: "1.5em"
                }}>←</button>

                <Quiz edit={true} quizName={quizName} updateQuizName={updateQuizName} quizInfo={quizInfo} updateQuizInfo={updateQuizInfo} />
                <button className={montserrat.className} style={{
                    backgroundColor: "var(--dusty-purple)",
                    color: "white",
                    fontSize: "1.25em",
                    padding: "15px"
                }} onClick={() => {
                    let fine = true;
                    for (let question of quizInfo) {
                        question.answers.length > 0 ? null : fine = false;
                    }

                    if (fine == true) {
                        if (quizInfo.length > 0) {
                            const quizData = {};
                            quizData[quizName] = quizInfo;
    
                            const tempQuizzes = JSON.parse(localStorage.getItem("quizzes")).slice();
                            tempQuizzes[quizID] = quizData;
    
                            localStorage.setItem("quizzes", JSON.stringify(tempQuizzes));
                            router.push("/");
                        } else {
                            alert("Please add at least one question to your quiz.")
                        }
                    } else {
                        alert("Please select one correct answer for each question.")
                    }
                }}>Save Quiz</button>
            </>
        : null)
    );
}
