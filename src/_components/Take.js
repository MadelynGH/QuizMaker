"use client"
import Quiz from "./Quiz.js";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

export default function Take() {
    const params = useParams();
    const quizID = params.quizID;
    const [quizName, updateQuizName] = useState(null);
    const [quizInfo, updateQuizInfo] = useState(null);
    const [takingState, updateTakingState] = useState(null);
    const [stage, updateStage] = useState(0);
    const [grades, updateGrades] = useState(null);
    const router = useRouter();

    useEffect(() => {
        let tempQuizInfo = Object.values(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0];
        updateQuizName(Object.keys(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0]);
        updateQuizInfo(tempQuizInfo);
        updateGrades(JSON.parse(localStorage.getItem("quizScores"))[quizID]);
        console.log(JSON.parse(localStorage.getItem("quizScores"))[quizID]);
        
        updateTakingState(new Array(tempQuizInfo.length));
    }, []);

    return (
        quizName != null && quizInfo != null && takingState != null && grades != null ?
            <>
                <h2>{quizName}</h2>
                <div style={{
                    display: stage == 0 ? "block" : "none"
                }}> 
                    <button onClick={() => {
                        let confirmation = confirm("Are you sure you want to return to the home screen? You will lose all your progress on this quiz.");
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
                    <Quiz edit={false} quizInfo={quizInfo} quizName={quizName} updateQuizInfo={updateQuizInfo} takingState={takingState} updateTakingState={updateTakingState} />
                    <button style={{
                        backgroundColor: "var(--dusty-purple)",
                        color: "white",
                        fontSize: "1.25em",
                        padding: "15px"
                    }} className={montserrat.className} onClick={() => {
                        if (!takingState.includes(undefined)) {
                            let maxScore = 0;
                            let score = 0;

                            for (let i in takingState) {
                                maxScore += 1;
                                if (quizInfo[i].answers.includes(takingState[i])) {
                                    score += 1;
                                }
                            }

                            let tempGrades = grades.slice();
                            tempGrades.push((score/maxScore)*100);
                            updateGrades(tempGrades);
                            
                            let tempQuizScores = JSON.parse(localStorage.getItem("quizScores"));
                            tempQuizScores[quizID] = tempGrades;
                            localStorage.setItem("quizScores", JSON.stringify(tempQuizScores));

                            updateStage(1);
                        } else {
                            alert("Please answer all the questions.");
                        }
                    }}>Grade</button>
                </div>
                
                <div style={{
                    display: stage == 1 ? "block" : "none"
                }}>
                    <h3><span style={{fontWeight: 600}}>Your Score: </span>{grades.length > 0 ? grades[grades.length-1].toFixed(1) : null}%</h3>
                    <button style={{
                        backgroundColor: "var(--dusty-purple)",
                        color: "white"
                    }} className={montserrat.className} onClick={() => router.push("/")}>Home</button>
                    <button className={montserrat.className} onClick={() => {
                        updateTakingState(new Array(Object.values(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0].length));
                        updateStage(0);
                    }}>Retake Quiz</button>
                    <h4>Past Scores:</h4>
                    <ul style={{
                        width: "fit-content",
                        marginLeft: "auto",
                        marginRight: "auto",
                        padding: 0,
                        textAlign: "left"
                    }}>
                        {grades.map((i, n) => ((grades.length-1-n) != (grades.length - 1)) ? <li key={n}>{grades[grades.length-1-n].toFixed(1)}%</li> : null)}
                    </ul>
                </div>
                </>
        : null
    );
}