import { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/auth'

/**
 * Authentication Context
 * Manages user authentication state across the application
 */
const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Check if user is logged in on mount
    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            // In a real app, verify token and fetch user data
            setUser({ token })
        }
        setLoading(false)
    }, [])

    /**
     * Login function
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise} Login response
     */
    const login = async (email, password) => {
        try {
            const data = await authService.login(email, password)
            setUser(data.user)
            localStorage.setItem('token', data.token)
            return data
        } catch (error) {
            throw error
        }
    }

    /**
     * Signup function
     * @param {Object} userData - User registration data
     * @returns {Promise} Signup response
     */
    const signup = async (userData) => {
        try {
            const data = await authService.signup(userData)
            setUser(data.user)
            localStorage.setItem('token', data.token)
            return data
        } catch (error) {
            throw error
        }
    }

    /**
     * Logout function
     * Clears user state and token
     */
    const logout = () => {
        setUser(null)
        localStorage.removeItem('token')
    }

    const value = {
        user,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
    }

    if (loading) {
        return <div className="min-h-screen bg-slate-dark flex items-center justify-center">
            <div className="text-glass-white">Loading...</div>
        </div>
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * Custom hook to use auth context
 * @returns {Object} Auth context value
 */
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider')
    }
    return context
}
