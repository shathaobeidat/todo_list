import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Organize your day, one task at a time</h1>
        <p>A simple todo list to add, complete and delete your tasks.</p>
        <Link to="/todos" className="btn">Get Started</Link>
      </div>

      <div className="features">
        <div className="feature">
          <span className="feature-icon">➕</span>
          <h3>Add</h3>
          <p>Write down new tasks quickly.</p>
        </div>
        <div className="feature">
          <span className="feature-icon">✅</span>
          <h3>Complete</h3>
          <p>Check off what you finished.</p>
        </div>
        <div className="feature">
          <span className="feature-icon">🗑️</span>
          <h3>Delete</h3>
          <p>Remove tasks you no longer need.</p>
        </div>
      </div>
    </div>
  )
}

export default Home
