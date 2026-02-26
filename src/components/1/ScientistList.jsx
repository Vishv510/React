import { useState } from "react"

const DATA_ARRAY = [
    { id: 0, name: 'Marie Curie' }, 
    { id: 1, name: 'Albert Einstein' }
];

export default function RenderList(){
    const [data, setData] = useState(DATA_ARRAY);

    const [cnt, setCnt] = useState(3);

    function click(){
        const newData = {
            id: cnt,
            name: "new Data"
        }
        setCnt(c => c + 1);

        setData([newData,  ...data]);
    }
    return (
        <div>

            <button onClick={click}>Add scientist</button>
        <ul>
            {data.map(d => (
                <li key={d.id}>
                    {d.name}
                </li>
            ))}
        </ul>    
    </div>)
}