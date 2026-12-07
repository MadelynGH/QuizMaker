import Take from "../../../_components/Take.js";

export function generateStaticParams() {
    return new Array(100).fill(0).map((i, n) => {return {quizID: n.toString()}});
}

export default function Page() {
    return (
        <Take />
    );
}
