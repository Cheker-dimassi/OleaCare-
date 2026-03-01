import axios from 'axios'

const api = axios.create({
    baseURL: '/api',
    timeout: 15000,
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// On 401, clear token and redirect to login
api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            window.location.href = '/login'
        }
        return Promise.reject(err)
    }
)

// ── Auth ──────────────────────────────────────────────────────────
export const authAPI = {
    login: (data) => api.post('/auth/login', data),
    register: (data) => api.post('/auth/register', data),
    me: () => api.get('/auth/me'),
}

// ── Dashboard ─────────────────────────────────────────────────────
export const dashboardAPI = {
    get: (farmId) => api.get(`/dashboard/${farmId}`),
}

// ── AI Agent ──────────────────────────────────────────────────────
export const agentAPI = {
    chat: (data) => api.post('/ai-agent/chat', data),
    simpleChat: (data) => api.post('/ai-agent/simple', data),
    status: () => api.get('/ai-agent/status'),
    getHistory: () => api.get('/ai-agent/history'),
    clearHistory: () => api.delete('/ai-agent/history'),
}

export default api
