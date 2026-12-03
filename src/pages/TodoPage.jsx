import { useState } from 'react'
import TodoList from '../components/TodoList.jsx'

function TodoPage({ todos, onAdd, onDelete, onToggle }) {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim() === '') return
    onAdd(text.trim())
    setText('')
  }

  return (
    <div>
      <h1>My Todos</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      <TodoList todos={todos} onDelete={onDelete} onToggle={onToggle} />
    </div>
  )
}

export default TodoPage
