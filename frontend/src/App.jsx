import { Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Playground from './pages/Playground'

/**
 * Main App component with routing configuration
 * Routes:
 * - / : Landing page with hero section
 * - /login : Authentication page
 * - /signup : Registration page
 * - /playground : AI workspace (main application)
 */
function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/playground" element={<Playground />} />
        </Routes>
    )
}

export default App
