import { useState } from 'react'
import { useTasks, useTasksDispatch } from './hooks/useTask'

export default function TaskList() {
  const tasks = useTasks()
  const dispatch = useTasksDispatch()
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  function handleEdit(task) {
    setEditId(task.id)
    setEditText(task.text)
  }

  function handleSaveEdit(task) {
    dispatch({ type: 'changed', id: task.id, text: editText, done: task.done })
    setEditId(null)
  }

  function handleToggle(task) {
    dispatch({ type: 'changed', id: task.id, text: task.text, done: !task.done })
  }

  function handleDelete(id) {
    dispatch({ type: 'deleted', id })
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(task => (
        <li key={task.id}>
          <input
            type="checkbox"
            checked={task.done}
            onChange={() => handleToggle(task)}
          />

          {editId === task.id ? (
            <>
              <input
                value={editText}
                onChange={e => setEditText(e.target.value)}
              />
              <button onClick={() => handleSaveEdit(task)}>Save</button>
            </>
          ) : (
            <span style={{
              flex: 1,
              textDecoration: task.done ? 'line-through' : 'none',
              color: task.done ? 'gray' : 'black'
            }}>
              {task.text}
            </span>
          )}

          {editId !== task.id && (
            <button onClick={() => handleEdit(task)}>Edit</button>
          )}
          <button onClick={() => handleDelete(task.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}