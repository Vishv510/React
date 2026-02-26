import { useState } from "react"

const TITLE_DATA = [{
    title: "title 1",
    content: "this is content 1 part"
},{
    title: "title 2",
    content: "this is content 2 part"
}]

function Panel({isActive, onShow, data, ind}){

    return (<div>
        <h1 onClick={onShow}>
            <strong>{data[ind].title}</strong>
        </h1>
        {isActive && (
            <div> {data[ind].content}</div>
        )}
    </div>)
}

export default function Accordion(){
    const [active, setActive] = useState(0);

    return <div>
        <Panel isActive={active === 0} onShow={() =>setActive(0)} data={TITLE_DATA} ind={0}/>
        <Panel isActive={active === 1} onShow={() =>setActive(1)} data={TITLE_DATA} ind={1}/>
    </div>
}