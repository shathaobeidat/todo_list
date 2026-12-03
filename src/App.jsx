import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import TodoPage from './pages/TodoPage.jsx'

function App() {
  const [todos, setTodos] = useState([])

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  return (
    <div className="app">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/todos">Todo List</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/todos"
          element={
            <TodoPage
              todos={todos}
              onAdd={addTodo}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          }
        />
      </Routes>
    </div>
  )
}

export default App
