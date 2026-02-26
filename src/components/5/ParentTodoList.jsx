import {  useCallback, useMemo, useState } from "react";
import ChildTodo from "./ChildTodo";
import {TODOS} from "./todos";

export default function ParentTodos () {
    const [todos,setTodos] = useState(TODOS);
    const [query, setQuery] = useState(""); 

    // useEffect(() => {
    //     const intervel = setInterval(() => {
    //         setTodos(todos);
    //     },1000);

    //     return () => clearInterval(intervel); 
    // },[])

    // without useCallback ,useMemo take time to load
    // function onToggle(id) {
    //     setTodos(prev => 
    //         prev.map(t => 
    //             t.id === id ? { ...t, completed: !t.completed} : t
    //         )
    //     )
    // }


    const onToggle = useCallback((id) => {
        setTodos(prevTodos => 
            prevTodos.map(todo => 
                todo.id === id ? { ...todo, completed: !todo.completed} : todo
            )
        )
    }, []);

    const filterTodos = useMemo(() => {
        return todos.filter(todo => 
            todo.text.toLowerCase().includes(query.toLowerCase())
        )
    }, [todos, query]);

    return (<>
    <div>

        <input
            placeholder="Search (not used)"
            value={query}
            onChange={e => setQuery(e.target.value)}
        />
    </div>
        <ul>
            {filterTodos.map(todo => 
                <li key={todo.id}>
                    <ChildTodo  todoData={todo} onToggle={onToggle}/>
                </li>
            )}
        </ul>
    </>)
}