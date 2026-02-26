import useDocumentTitle from "./Hooks/useDocumentTitle";

export default function HomePage() {
    const documentTitle = useDocumentTitle('Home');

    return (<div>
        <p> Docuemnt Title: {documentTitle}</p>
        <p>Home Page</p>
    </div>)
}