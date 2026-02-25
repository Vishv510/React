import {  useCallback, useState } from "react";
import { todos } from "./todos";
import ChildTodo from "./ChildTodo";



export default function ParentTodos () {
    let [Todos,setTodos] = useState(todos);
    const [query, setQuery] = useState(""); 

    // useEffect(() => {
    //     const intervel = setInterval(() => {
    //         setTodos(todos);
    //     },1000);

    //     return () => clearInterval(intervel); 
    // },[])

    // function onToggle(id) {
    //     setTodos(prev => 
    //         prev.map(t => 
    //             t.id === id ? { ...t, completed: !t.completed} : t
    //         )
    //     )
    // }


    const onToggle = useCallback((id) => {
        setTodos(prev => 
            prev.map(t => 
                t.id === id ? { ...t, completed: !t.completed} : t
            )
        )
    }, []);

    return (<>
    <div>

        <input
            placeholder="Search (not used)"
            value={query}
            onChange={e => setQuery(e.target.value)}
        />
    </div>
        <ul>
            {Todos.map((todo) => 
                <li key={todo.id}>
                    <ChildTodo  todoData={todo} onToggle={onToggle}/>
                </li>
            )}
        </ul>
    </>)
}