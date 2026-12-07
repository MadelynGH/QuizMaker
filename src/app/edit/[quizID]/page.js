import Edit from "../../../_components/Edit.js";

export function generateStaticParams() {
    return new Array(100).fill(0).map((i, n) => {return {quizID: n.toString()}});
}

export default function Page() {
    return (
        <Edit />
    );
}
