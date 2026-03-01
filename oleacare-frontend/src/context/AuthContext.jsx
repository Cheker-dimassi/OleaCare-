import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../api/client'

const AuthContext = createContext(null)

// ── Demo user (no backend needed) ────────────────────────────
const DEMO_USER = {
    id: 'demo-001',
    first_name: 'Ahmed',
    last_name: 'Ben Ali',
    email: 'farmer@example.com',
    role: 'farmer',
    farm_id: 'demo',
}
const DEMO_TOKEN = 'demo-token-oleacare-2025'

// ── Storage helper (respects "Remember Me") ───────────────────
// rememberMe=true  → localStorage  (survives browser close)
// rememberMe=false → sessionStorage (cleared when tab closes)
function getStorage() {
    return localStorage.getItem('remember_me') === 'true'
        ? localStorage
        : sessionStorage
}

function saveSession(token, user) {
    const storage = getStorage()
    storage.setItem('token', token)
    storage.setItem('user', JSON.stringify(user))
}

function clearSession() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    localStorage.removeItem('remember_me')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')
}

function readSession() {
    // Check localStorage first, then sessionStorage
    const token = localStorage.getItem('token') || sessionStorage.getItem('token')
    const raw = localStorage.getItem('user') || sessionStorage.getItem('user')
    const user = raw ? JSON.parse(raw) : null
    return { token, user }
}

export function AuthProvider({ children }) {
    const { user: storedUser, token: storedToken } = readSession()
    const [user, setUser] = useState(storedUser)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const { token } = readSession()
        if (!token) { setLoading(false); return }

        // Demo token — no API call needed
        if (token === DEMO_TOKEN) { setLoading(false); return }

        // Verify token with backend
        authAPI.me()
            .then(res => {
                // Backend returns: { success, data: { user } }
                const u = res.data?.data?.user || res.data?.user || res.data
                setUser(u)
            })
            .catch(() => {
                clearSession()
                setUser(null)
            })
            .finally(() => setLoading(false))
    }, [])

    /** Real login — requires backend + database */
    const login = async (email, password, rememberMe = false) => {
        // Set remember preference BEFORE saving session
        if (rememberMe) {
            localStorage.setItem('remember_me', 'true')
        } else {
            localStorage.removeItem('remember_me')
        }

        const res = await authAPI.login({ email, password })
        // Backend returns: { success: true, data: { user, token } }
        const { user, token } = res.data?.data || res.data
        saveSession(token, user)
        setUser(user)
        return user
    }

    /** Real registration */
    const register = async (fields) => {
        const res = await authAPI.register(fields)
        const { user, token } = res.data?.data || res.data
        // After register, default to session-only (not remembered)
        sessionStorage.setItem('token', token)
        sessionStorage.setItem('user', JSON.stringify(user))
        setUser(user)
        return user
    }

    /** Demo login — 100% offline */
    const loginDemo = () => {
        localStorage.setItem('remember_me', 'true')
        localStorage.setItem('token', DEMO_TOKEN)
        localStorage.setItem('user', JSON.stringify(DEMO_USER))
        setUser(DEMO_USER)
    }

    const logout = () => {
        clearSession()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, loginDemo, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)
