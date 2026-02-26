import { useReducer, useState } from "react";

const initialTodos = [
    { id: 1, text: 'Learn React', done: false },
]

function reducer(state, action){
    switch (action.type){
        case "added":
            return [...state, {
                id: action.id,
                text: action.text,
                done: false
            }];

        case "toggle":
            return state.map(todo => todo.id === action.id ? { ...todo, done: !todo.done} : todo);

        case "changed": {
            return state.map(todo => todo.id === action.id ? { ...todo, text:action.text, done: action.done}: todo);
        }

        case "deleted": {
            return state.filter(todo => todo.id !== action.id);
        }

        default:
            return state;
    }
}

export default function TodoList(){
    const [cnt, setCnt] = useState(2);
    const [todoItems, dispatch ] = useReducer(reducer, initialTodos); 
    const [text, setText] = useState();
    const [editId, setEditId] = useState(null);

    function handleAdd(){
        dispatch({type: "added", id: cnt, text: text, done: false})
        setCnt(cnt => cnt + 1);
        setText('');
    }

    function handleEdit(todo) {
        setEditId(todo.id)
    }

    function handleToggle(todo){
        dispatch({type: "changed", id:todo.id})
    }

    function handleDelete(id){
        dispatch({type:"deleted" , id});
    }

    function handleSaveEdit(todo){
        dispatch({type:"changed", id: todo.id, text: text});
        setEditId(-1);
        setText('');
    }
    return (<div>
        <div>
            <input type="text" value={text} onChange={e => {
                setText(e.target.value);
            }}/>
            <button onClick={handleAdd}>Add</button>
        </div>
        
        <ul>
            {todoItems.map(todo => (
                <li key={todo.id}>
                    <input type="checkbox" checked={todo.done} onChange={() => handleToggle(todo)}/>

                    {editId === todo.id ? (
                        <>
                            <input type="text" onChange={e => setText(e.target.value)}/>
                            <button onClick={()=> handleSaveEdit(todo)}>Save </button>
                        </>
                    ) :
                        <>
                            <span>
                                {todo.text}
                            </span>
                        </>
                    }
                    {editId !== todo.id && (
                        <button onClick={() => handleEdit(todo)}>Edit</button>
                    )}
                        <button onClick={() => handleDelete(todo.id)} >Delete</button>
                </li>
            ))}
        </ul>
    </div>)
}