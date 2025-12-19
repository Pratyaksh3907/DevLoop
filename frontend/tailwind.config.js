/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Primary Colors
                'cyber-blue': '#3B82F6',
                'neon-purple': '#A855F7',
                'vivid-sky': '#0EA5E9',

                // Supporting Colors
                'slate-dark': '#0F172A',
                'gunmetal': '#1E293B',
                'glass-white': '#F8FAFC',
                'gray-accent': '#94A3B8',

                // Glow + Accent Colors
                'ai-glow': '#00F5A0',
                'electric-pink': '#FF2770',
            },
            backgroundImage: {
                'gradient-cyber': 'linear-gradient(135deg, #3B82F6 0%, #A855F7 100%)',
                'gradient-glow': 'linear-gradient(135deg, #0EA5E9 0%, #A855F7 100%)',
            },
            boxShadow: {
                'glow-blue': '0 0 20px rgba(59, 130, 246, 0.5)',
                'glow-purple': '0 0 20px rgba(168, 85, 247, 0.5)',
                'glow-combined': '0 0 30px rgba(59, 130, 246, 0.3), 0 0 60px rgba(168, 85, 247, 0.2)',
            },
            backdropBlur: {
                'xs': '2px',
            },
        },
    },
    plugins: [],
}
