import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Code2, Zap, Play } from 'lucide-react'
import ParticleBackground from '../components/ParticleBackground'
import Button from '../components/Button'

/**
 * Landing Page - Hero Section
 * Features:
 * - Animated particle background
 * - Glowing gradient title
 * - CTA buttons for Playground and Login
 * - Feature highlights with icons
 */
const Landing = () => {
    return (
        <div className="min-h-screen bg-slate-dark relative overflow-hidden">
            {/* Animated Particle Background */}
            <ParticleBackground />

            {/* Hero Section */}
            <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gunmetal/50 backdrop-blur-sm border border-cyber-blue/30 mb-8"
                    >
                        <Sparkles className="w-4 h-4 text-ai-glow" />
                        <span className="text-sm text-glass-white">Powered by Advanced AI Agents</span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-cyber bg-clip-text text-transparent animate-gradient"
                    >
                        DevLoop
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xl md:text-2xl text-gray-accent mb-4"
                    >
                        AI-Powered Coding Workspace
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="text-lg text-glass-white/80 mb-12 max-w-2xl mx-auto"
                    >
                        Generate, Debug, and Execute Code with intelligent agents.
                        <br />
                        Experience the future of development.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <Link to="/playground">
                            <Button variant="gradient" size="lg" className="flex items-center space-x-2">
                                <Play className="w-5 h-5" />
                                <span>Try Playground</span>
                            </Button>
                        </Link>

                    </motion.div>

                    {/* Feature Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
                    >
                        {/* Feature 1 */}
                        <div className="glass-card p-6 hover:shadow-glow-blue transition-all">
                            <div className="w-12 h-12 bg-gradient-cyber rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <Code2 className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-glass-white mb-2">AI Code Generation</h3>
                            <p className="text-gray-accent">
                                Generate production-ready code from natural language descriptions
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="glass-card p-6 hover:shadow-glow-purple transition-all">
                            <div className="w-12 h-12 bg-gradient-glow rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-glass-white mb-2">Instant Debugging</h3>
                            <p className="text-gray-accent">
                                AI-powered debugging that identifies and fixes issues automatically
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="glass-card p-6 hover:shadow-glow-combined transition-all">
                            <div className="w-12 h-12 bg-neon-purple rounded-lg flex items-center justify-center mb-4 mx-auto">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-semibold text-glass-white mb-2">Smart Execution</h3>
                            <p className="text-gray-accent">
                                Run and test code in a secure, isolated environment
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-dark to-transparent pointer-events-none" />
        </div>
    )
}

export default Landing
