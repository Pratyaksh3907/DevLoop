import { Link } from 'react-router-dom'
import { Code2, Zap } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * Navigation Bar Component
 * Features: Glassmorphic background, brand logo, navigation links
 * Used across authenticated pages
 * 
 * @param {boolean} showLinks - Show navigation links (for authenticated pages)
 */
const Navbar = ({ showLinks = true }) => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-cyber-blue/30"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Brand Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="p-2 bg-gradient-cyber rounded-lg shadow-glow-combined">
                            <Code2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold text-glass-white group-hover:text-cyber-blue transition-colors">
                            DevLoop
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    {showLinks && (
                        <div className="hidden md:flex items-center space-x-8">
                            <Link
                                to="/playground"
                                className="flex items-center space-x-2 text-gray-accent hover:text-cyber-blue transition-colors"
                            >
                                <Zap className="w-4 h-4" />
                                <span>Playground</span>
                            </Link>
                            <Link
                                to="/"
                                className="text-gray-accent hover:text-cyber-blue transition-colors"
                            >
                                Docs
                            </Link>
                            <Link
                                to="/"
                                className="text-gray-accent hover:text-cyber-blue transition-colors"
                            >
                                Community
                            </Link>
                        </div>
                    )}

                    {/* Auth Buttons */}

                </div>
            </div>
        </motion.nav>
    )
}

export default Navbar
