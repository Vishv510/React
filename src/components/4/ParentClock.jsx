import { useState } from "react";
import ClockComponent from "./Clock"

export default function ParentClock() {
    
    const [show, setShow] = useState(true);
    return (<>
        <button onClick={() => setShow(!show)}>Clock</button>

        {show && <ClockComponent />}
    </>)
}