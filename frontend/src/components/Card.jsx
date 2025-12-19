import { motion } from 'framer-motion'

/**
 * Reusable Card Component with Glassmorphism
 * Features: Glass effect, gradient border option, hover animations
 * 
 * @param {ReactNode} children - Card content
 * @param {boolean} hover - Enable hover animation
 * @param {boolean} glowBorder - Enable gradient glow border
 * @param {string} className - Additional CSS classes
 */
const Card = ({
    children,
    hover = false,
    glowBorder = false,
    className = ''
}) => {
    const baseStyles = 'glass-card p-6'
    const borderStyles = glowBorder ? 'gradient-border' : ''

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
            className={`${baseStyles} ${borderStyles} ${className}`}
        >
            {children}
        </motion.div>
    )
}

export default Card
