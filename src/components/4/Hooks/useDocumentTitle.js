import { useRef} from "react";
import { useEffect } from "react";

export default function useDocumentTitle(title){
    const ref = useRef(document);
    // const [documentTitle, setDocumentTitle] = useState(title);
    useEffect(() => {
        // setDocumentTitle(title); // trying to update using useState but not render on cuurent DOM / for cuurent DOM ref only use
        ref.current.title = title;
        // console.log(ref.current.title); // console current react snapshot state
    }, [title]);
    return title;
}