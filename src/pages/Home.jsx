import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Welcome!</h1>
      <p>This is a simple Todo List app built with React.</p>
      <Link to="/todos">Go to my todos →</Link>
    </div>
  )
}

export default Home
