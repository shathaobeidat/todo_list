import { useState } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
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
      <nav className="navbar">
        <span className="logo">✔ TodoApp</span>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/todos">Todo List</NavLink>
        </div>
      </nav>

      <main className="content">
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
      </main>
    </div>
  )
}

export default App
