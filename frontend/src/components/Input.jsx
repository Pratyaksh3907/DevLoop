import { forwardRef } from 'react'

/**
 * Reusable Input Component
 * Features: Glassmorphic background, glow on focus, error states
 * 
 * @param {string} label - Input label text
 * @param {string} type - Input type (text, email, password, etc.)
 * @param {string} error - Error message to display
 * @param {string} placeholder - Placeholder text
 * @param {string} className - Additional CSS classes
 */
const Input = forwardRef(({
    label,
    type = 'text',
    error,
    placeholder,
    className = '',
    ...props
}, ref) => {
    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-glass-white mb-2">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                type={type}
                placeholder={placeholder}
                className={`
          w-full px-4 py-3 
          bg-gunmetal/70 backdrop-blur-sm
          border ${error ? 'border-electric-pink' : 'border-gray-accent/30'}
          rounded-lg
          text-glass-white placeholder-gray-accent
          focus:outline-none focus:border-cyber-blue focus:ring-2 focus:ring-cyber-blue/50
          transition-all duration-300
          ${error ? 'shadow-glow-purple' : 'focus:shadow-glow-blue'}
        `}
                {...props}
            />
            {error && (
                <p className="mt-2 text-sm text-electric-pink">{error}</p>
            )}
        </div>
    )
})

Input.displayName = 'Input'

export default Input
