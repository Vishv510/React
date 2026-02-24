import { useRef, useState } from "react";
import { useEffect } from "react";

export default function useDocumentTitle(title){
    const ref = useRef(document);
    const [documentTitle, setDocumentTitle] = useState();
    useEffect(() => {
        ref.current.title = title;
        setDocumentTitle(() => title);
        console.log(ref.current.title); // console current react snapshot state
    }, [title]);
    return documentTitle;
}