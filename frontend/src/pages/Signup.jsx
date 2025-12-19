import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock, Github, Chrome } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import { useAuth } from '../context/AuthContext'

/**
 * Signup Page
 * Features:
 * - User registration form (name, username, email, password)
 * - Purple-blue gradient submit button
 * - Social signup placeholders
 * - Form validation
 * - Link to login page
 */
const Signup = () => {
    const navigate = useNavigate()
    const { signup } = useAuth()
    const [formData, setFormData] = useState({
        name: '',
        username: '',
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

        // Basic validation
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters')
            setLoading(false)
            return
        }

        try {
            await signup(formData)
            navigate('/playground')
        } catch (err) {
            setError(err.response?.data?.message || 'Signup failed. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-dark flex items-center justify-center px-4 py-12">
            {/* Background Gradient */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 bg-cyber-blue/20 rounded-full blur-3xl" />
            </div>

            {/* Signup Card */}
            <div className="relative z-10 w-full max-w-md">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Logo/Title */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold bg-gradient-glow bg-clip-text text-transparent mb-2">
                            Create Account
                        </h1>
                        <p className="text-gray-accent">Join DevLoop and start coding with AI</p>
                    </div>

                    <Card glowBorder className="p-8">
                        {/* Error Message */}
                        {error && (
                            <div className="mb-4 p-3 bg-electric-pink/10 border border-electric-pink rounded-lg">
                                <p className="text-sm text-electric-pink">{error}</p>
                            </div>
                        )}

                        {/* Signup Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Full Name"
                                type="text"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <Input
                                label="Username"
                                type="text"
                                name="username"
                                placeholder="johndoe"
                                value={formData.username}
                                onChange={handleChange}
                                required
                            />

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

                            <div className="text-xs text-gray-accent">
                                By signing up, you agree to our{' '}
                                <Link to="/" className="text-cyber-blue hover:underline">
                                    Terms of Service
                                </Link>{' '}
                                and{' '}
                                <Link to="/" className="text-cyber-blue hover:underline">
                                    Privacy Policy
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                variant="gradient"
                                className="w-full"
                                disabled={loading}
                            >
                                {loading ? 'Creating account...' : 'Create Account'}
                            </Button>
                        </form>

                        {/* Divider */}
                        <div className="my-6 flex items-center">
                            <div className="flex-1 border-t border-gray-accent/30" />
                            <span className="px-4 text-sm text-gray-accent">or sign up with</span>
                            <div className="flex-1 border-t border-gray-accent/30" />
                        </div>


                        {/* Login Link */}
                        <p className="mt-6 text-center text-sm text-gray-accent">
                            Already have an account?{' '}
                            <Link to="/login" className="text-neon-purple hover:text-vivid-sky font-semibold transition-colors">
                                Login
                            </Link>
                        </p>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}

export default Signup
