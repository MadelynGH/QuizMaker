import Edit from "../../../_components/Edit.js";

export function generateStaticParams() {
    return [{quizID: useParams().quizID}];
}

export default function Page() {
    return (
        <Edit />
    );
}
