import { useState } from 'react'
import { useTasksDispatch } from './hooks/useTask'

export default function AddTask() {
  const [text, setText] = useState('')
  const dispatch = useTasksDispatch()

  function handleAdd() {
    if (!text.trim()) return
    dispatch({ type: 'added', text })
    setText('')
  }

  return (
    <div >
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add new task..."
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  )
}