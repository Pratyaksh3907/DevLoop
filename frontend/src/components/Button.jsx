import { motion } from 'framer-motion'

/**
 * Reusable Button Component
 * Variants: primary (cyber-blue), secondary (neon-purple), outline
 * Features: Framer Motion animations, glow effects, responsive sizing
 * 
 * @param {string} variant - Button style variant
 * @param {string} size - Button size (sm, md, lg)
 * @param {ReactNode} children - Button content
 * @param {function} onClick - Click handler
 * @param {string} className - Additional CSS classes
 * @param {string} type - Button type attribute
 */
const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    type = 'button',
    ...props
}) => {
    const baseStyles = 'font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-dark'

    const variants = {
        primary: 'bg-cyber-blue hover:bg-blue-600 text-white shadow-glow-blue hover:shadow-glow-combined',
        secondary: 'bg-neon-purple hover:bg-purple-600 text-white shadow-glow-purple hover:shadow-glow-combined',
        outline: 'border-2 border-cyber-blue text-cyber-blue hover:bg-cyber-blue hover:text-white',
        gradient: 'bg-gradient-cyber text-white shadow-glow-combined hover:scale-105',
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    }

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            onClick={onClick}
            type={type}
            {...props}
        >
            {children}
        </motion.button>
    )
}

export default Button
