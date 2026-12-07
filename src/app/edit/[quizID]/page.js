import Edit from "../../../_components/Edit.js";

export function generateStaticParams() {
    return [{quizID: "0"}];
}

export default function Page() {
    return (
        <Edit />
    );
}
