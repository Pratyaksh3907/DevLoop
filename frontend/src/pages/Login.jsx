import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, Github, Chrome } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { useAuth } from '../context/AuthContext'

/**
 * Login Page
 * Features:
 * - Glassmorphic login card
 * - Email and password authentication
 * - Social login placeholders (GitHub, Google)
 * - Form validation
 * - Link to signup page
 */
const Login = () => {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            await login(formData.email, formData.password)
            navigate('/playground')
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-dark flex items-center justify-center px-4 py-12">
            {/* Background Gradient */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl" />
            </div>

            {/* Login Card */}
            <div className="relative z-10 w-full max-w-md">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Logo/Title */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold bg-gradient-cyber bg-clip-text text-transparent mb-2">
                            Welcome Back
                        </h1>
                        <p className="text-gray-accent">Login to continue to DevLoop</p>
                    </div>

                    <Card glowBorder className="p-8">
                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-electric-pink/10 border border-electric-pink rounded-lg">
                                <p className="text-sm text-electric-pink">{error}</p>
                            </div>
                        )}

                        {/* Login Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Email"
                                type="email"
                                name="email"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                label="Password"
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center text-gray-accent cursor-pointer">
                                    <input type="checkbox" className="mr-2" />
                                    Remember me
                                </label>
                                <Link to="/" className="text-cyber-blue hover:text-vivid-sky transition-colors">
                                    Forgot password?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                variant="gradient"
                                className="w-full"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </Button>
                        </form>

                        {/* Divider */}
                        <div className="my-6 flex items-center">
                            <div className="flex-1 border-t border-gray-accent/30" />
                            <span className="px-4 text-sm text-gray-accent">or continue with</span>
                            <div className="flex-1 border-t border-gray-accent/30" />
                        </div>



                        {/* Signup Link */}
                        <p className="mt-6 text-center text-sm text-gray-accent">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-cyber-blue hover:text-vivid-sky font-semibold transition-colors">
                                Sign up
                            </Link>
                        </p>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}

export default Login
