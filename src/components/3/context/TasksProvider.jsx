import { useReducer } from "react";
import { TaskContext, TasksDispatchContext } from "./TaskContext";

//defien reducer function 
function tasksReducer(state, action) {
    switch (action.type) {
        case 'added':
            return [...state, {
                id: crypto.randomUUID(), //better then Data.now() to assign ID; 
                text:action.text,
                done: false
            }]

        case "changed" :
            return state.map(task => 
                task.id === action.id ? { ...task, text: action.text, done: action.done} : task
            )

        case "deleted": 
            return state.filter(task => task.id !== action.id)

        default:
            return state;
    }
}

const initialTasks = [
  { id: crypto.randomUUID(), text: 'Learn React', done: false },
  { id: crypto.randomUUID(), text: 'Build a project', done: false },
]

export function TasksProvider ({children}) {
    const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);


    return (
        <TaskContext.Provider value={tasks}>
            <TasksDispatchContext.Provider  value={dispatch}>
                {children}
            </TasksDispatchContext.Provider>
        </TaskContext.Provider>
    )
}