"use client"
import Quiz from "./Quiz.js";
import { useParams, } from "next/navigation";
import { useState, useEffect } from "react";

export default function Take() {
    const params = useParams();
    const quizID = params.quizID;
    const [quizName, updateQuizName] = useState(null);
    const [quizInfo, updateQuizInfo] = useState(null);
    const [takingState, updateTakingState] = useState(null);

    useEffect(() => {
        let tempQuizInfo = Object.values(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0];
        updateQuizName(Object.keys(JSON.parse(localStorage.getItem("quizzes"))[quizID])[0]);
        updateQuizInfo(tempQuizInfo);
        
        let tempTakingState = new Array(tempQuizInfo.length);
        updateTakingState(tempTakingState);
    }, []);

    return (
        quizName != null && quizInfo != null && takingState != null ?
            <>
                <Quiz edit={false} quizInfo={quizInfo} quizName={quizName} updateQuizInfo={updateQuizInfo} takingState={takingState} updateTakingState={updateTakingState} />
            </>
        : null
    );
}