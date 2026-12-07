"use client"
import { useRouter } from "next/navigation";
import { Montserrat } from "next/font/google";
import { useEffect, useState } from "react";
import styles from "./styles.module.css";

const montserrat = Montserrat({
    weight: ["400", "500", "600", "700", "800"]
});

function QuizCard({ quiz, quizID, quizzes, updateQuizzes, quizScores, updateQuizScores }) {
    const router = useRouter();
    
    return (
        <div style={{
            boxShadow: "0px 0px 15px 1px var(--lighter-dusty-purple)",
            width: "30vw",
            padding: "30px",
            borderRadius: "20px",
            margin: "30px",
            display: "flex",
            flexFlow: "column nowrap"
        }}>
            <button className={`${montserrat.className} ${styles.plainButton}`} onClick={() => {
                let confirmation = confirm('Are you sure you want to delete the quiz "' + Object.keys(quiz)[0] + '"?');
                if (confirmation) {
                    let tempQuizzes = quizzes.slice();
                    tempQuizzes.splice(quizID, 1);
                    localStorage.setItem("quizzes", JSON.stringify(tempQuizzes));
                    updateQuizzes(tempQuizzes);

                    let tempQuizScores = quizScores.slice();
                    tempQuizScores.splice(quizID, 1);
                    localStorage.setItem("quizScores", JSON.stringify(tempQuizScores));
                    updateQuizScores(tempQuizScores);
                }
            }} style={{
                alignSelf: "end"
            }}>🗑️</button>
            <h3 style={{
                marginTop: 0
            }}>{Object.keys(quiz)[0]}</h3>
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
    const [quizScores, updateQuizScores] = useState(null);
    useEffect(() => {
        if (!localStorage.getItem("quizzes")) {
            localStorage.setItem("quizzes", JSON.stringify([]));
            updateQuizzes([]);
        } else {
            updateQuizzes(JSON.parse(localStorage.getItem("quizzes")));
        }

        if (!localStorage.getItem("quizScores")) {
            localStorage.setItem("quizScores", JSON.stringify([]));
            updateQuizScores([]);
        } else {
            updateQuizScores(JSON.parse(localStorage.getItem("quizScores")));
        }
    }, [])

    return (
        quizzes != null && quizScores != null ? <>
            <button onClick={() => {
                if (quizzes.length < 100) {
                    let tempQuizzes = quizzes.slice();
                    tempQuizzes.push({"Untitled Quiz": []});
                    localStorage.setItem("quizzes", JSON.stringify(tempQuizzes));
    
                    let tempQuizScores = quizScores.slice();
                    tempQuizScores.push([]);
                    localStorage.setItem("quizScores", JSON.stringify(tempQuizScores));
                    updateQuizScores(tempQuizScores);
                    router.push(`/edit/${tempQuizzes.length - 1}`);
                } else {
                    alert("Sorry, you've reached your quiz creation limit.")
                }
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
                {quizzes.map((i, n) => <QuizCard quiz={i} key={n} quizID={n} quizzes={quizzes} updateQuizzes={updateQuizzes} quizScores={quizScores} updateQuizScores={updateQuizScores} />)}
            </div>
        </> : null
    );
}
