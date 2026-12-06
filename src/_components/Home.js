"use client"
import { useRouter } from "next/navigation";
import { Montserrat } from "next/font/google";
import { useEffect, useState } from "react";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

function QuizCard({ quiz, quizID }) {
    const router = useRouter();
    
    return (
        <div style={{
            boxShadow: "0px 0px 15px 1px var(--lighter-dusty-purple)",
            width: "30vw",
            padding: "30px",
            borderRadius: "20px",
            margin: "30px"
        }}>
            <h3>{Object.keys(quiz)[0]}</h3>
            <button className={montserrat.className} onClick={() => {
                router.push(`/edit/${quizID}`)
            }}>✎ Edit Quiz</button>
            <button className={montserrat.className} onClick={() => {
                router.push(`/take/${quizID}`)
            }}>☑ Take Quiz</button>
        </div>
    );
}

export default function Home() {
    const router = useRouter();
    const [quizzes, updateQuizzes] = useState(null);
    useEffect(() => {
        if (!localStorage.getItem("quizzes")) {
            localStorage.setItem("quizzes", JSON.stringify([]));
            updateQuizzes([]);
        } else {
            updateQuizzes(JSON.parse(localStorage.getItem("quizzes")));
        }
    }, [])

    return (
        quizzes != null ? <>
            <button onClick={() => {
                let tempQuizzes = quizzes.slice();
                tempQuizzes.push({"Untitled Quiz": []});
                localStorage.setItem("quizzes", JSON.stringify(tempQuizzes));
                router.push(`/edit/${tempQuizzes.length - 1}`);
            }} className={montserrat.className} style={{
                backgroundColor: "var(--dusty-purple)",
                color: "white"
            }}>+ New Quiz</button>

            <hr />
            
            <h2>My Quizzes</h2>

            <div style={{
                display: "flex",
                flexFlow: "row wrap",
                marginLeft: "auto",
                marginRight: "auto",
                width: "fit-content",
                marginTop: "30px",
                justifyContent: "center"
            }}>
                {quizzes.map((i, n) => <QuizCard quiz={i} key={n} quizID={n} />)}
            </div>
        </> : null
    );
}