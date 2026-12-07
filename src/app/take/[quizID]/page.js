import Take from "../../../_components/Take.js";

export function generateStaticParams() {
    return new Array(100).map((i, n) => {quizID: n.toString()});
}

export default function Page() {
    return (
        <Take />
    );
}
