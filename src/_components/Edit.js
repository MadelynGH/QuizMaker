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
        <>
            {quizName != null && quizInfo != null ?
                <>
                    <Quiz edit={true} quizName={quizName} updateQuizName={updateQuizName} quizInfo={quizInfo} updateQuizInfo={updateQuizInfo} />
                    <button className={montserrat.className} style={{
                        backgroundColor: "var(--dusty-purple)",
                        color: "white",
                        fontSize: "1.25em",
                        padding: "15px"
                    }} onClick={() => {
                        const quizData = {};
                        quizData[quizName] = quizInfo;

                        const tempQuizzes = JSON.parse(localStorage.getItem("quizzes")).slice();
                        tempQuizzes[quizID] = quizData;

                        localStorage.setItem("quizzes", JSON.stringify(tempQuizzes));
                        router.push("/");
                    }}>Save Quiz</button>
                </>
            : null}
        </>
    );
}