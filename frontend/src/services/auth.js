import api from './api'

/**
 * Authentication service
 * Handles all auth-related API calls
 */
export const authService = {
    /**
     * Login user
     * @param {string} email - User email
     * @param {string} password - User password
     * @returns {Promise} Login response with token and user data
     */
    login: async (email, password) => {
        const response = await api.post('/auth/login', { email, password })
        return response.data
    },

    /**
     * Register new user
     * @param {Object} userData - User registration data
     * @param {string} userData.name - User full name
     * @param {string} userData.username - Username
     * @param {string} userData.email - User email
     * @param {string} userData.password - User password
     * @returns {Promise} Signup response with token and user data
     */
    signup: async (userData) => {
        const response = await api.post('/auth/signup', userData)
        return response.data
    },

    /**
     * Logout user (client-side only, clears token)
     */
    logout: () => {
        localStorage.removeItem('token')
    },
}
