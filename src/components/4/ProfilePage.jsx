import useDocumentTitle from "./Hooks/useDocumentTitle";

export default function ProfilePage() {
    const documentTitle = useDocumentTitle('User Profile');

    return (<div>
        <p>Document Title: {documentTitle}</p>
        <p>Profile Page</p>
    </div>)
}