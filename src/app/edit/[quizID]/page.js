import Edit from "../../../_components/Edit.js";

export function generateStaticParams() {
    return new Array(100).map((i, n) => {quizID: n.toString()});
}

export default function Page() {
    return (
        <Edit />
    );
}
