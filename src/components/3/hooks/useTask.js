import { useContext } from "react";
import { TaskContext, TasksDispatchContext } from "../context/TaskContext";

export function useTasks(){
    const context = useContext(TaskContext);
    if(context === null) {
        throw new Error("UseTasks must be used within a TaskProvider");
    }
    return context;
}

export function useTasksDispatch() {
    const context =  useContext(TasksDispatchContext);
    if (context === null) {
        throw new Error("useTasksDispatch must be used within a TasksProvider");
    }
    return context;
}