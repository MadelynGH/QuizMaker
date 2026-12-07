import Take from "../../../_components/Take.js";

export function generateStaticParams() {
    return [{quizID: "0"}];
}

export default function Page() {
    return (
        <Take />
    );
}
