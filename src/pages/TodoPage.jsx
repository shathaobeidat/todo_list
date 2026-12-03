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

  const doneCount = todos.filter((todo) => todo.completed).length

  return (
    <div className="todo-card">
      <div className="todo-header">
        <h1>My Tasks</h1>
        <span className="badge">
          {doneCount} / {todos.length} done
        </span>
      </div>

      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What do you need to do?"
        />
        <button type="submit" className="btn">Add</button>
      </form>

      <TodoList todos={todos} onDelete={onDelete} onToggle={onToggle} />
    </div>
  )
}

export default TodoPage
