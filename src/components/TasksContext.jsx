import { createContext, useContext, useReducer } from "react";

export const TaskContext = createContext(null); // for State context
export const TasksDispatchContext = createContext(null); // for reducer function


function tasksReducer(state, action) {
    switch (action.type) {
        case 'added':
            return [...state, {
                id: Date.now(),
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
  { id: 1, text: 'Learn React', done: false },
  { id: 2, text: 'Build a project', done: false },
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

export function useTasks(){
    return useContext(TaskContext);
}

export function useTasksDispatch() {
    return useContext(TasksDispatchContext);
}