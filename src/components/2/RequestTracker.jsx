import { useState } from "react"

export default function RequestTracker(){
    const [pending, setPending] = useState(0);

    function handleBuy(){
        setPending(pending + 1);
        setPending(pending + 1);
        setPending(pending + 1);
        // only happen + 1 not +3
        console.log(pending);
    }

    function handleBuyUpdate(){
        setPending(pending => pending + 1);
        setPending(pending => pending + 1);
        setPending(pending => pending + 1);
        // add value +3
    }

    function handleSell() {
        setPending(p => p -1);
        console.log(pending);
    }

    return (<>
        <h1>Pending value: {pending}</h1>
        <button onClick={handleBuy}>Buy old +1</button> <br />
        <button onClick={handleSell}>Sell</button>
        <button onClick={handleBuyUpdate}>Buy update +3</button>
    </>)
} 