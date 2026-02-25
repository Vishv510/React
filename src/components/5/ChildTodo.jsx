import React from "react";

function slowFunction() {
  let start = performance.now();
  while (performance.now() - start < 30) {} 
}

function ChildTodo({todoData, onToggle}) {
    slowFunction(); // artificial lag
    // console.log("Render:", todoData.id);

    return (<>
        
        <span>{<input type="checkbox" checked={todoData.completed} onChange={() => onToggle(todoData.id)}/>}</span>
        <span>{todoData.text}</span>
    </>)
}

export default React.memo(ChildTodo); // it is not render when props are not change, it is render when passing prop are change
// this is not work because every todo change then this component re-render , for use Memo => we have to pass all todo lists in this component