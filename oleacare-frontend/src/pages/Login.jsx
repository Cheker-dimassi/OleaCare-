import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Leaf, Eye, EyeOff, Zap, LogIn } from 'lucide-react'

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' })
    const [rememberMe, setRememberMe] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPw, setShowPw] = useState(false)
    const { login, loginDemo } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await login(form.email, form.password, rememberMe)
            navigate('/dashboard')
        } catch (err) {
            const msg = err.response?.data?.message
                || err.response?.data?.error
                || 'Email ou mot de passe invalide'
            setError(msg)
        } finally {
            setLoading(false)
        }
    }

    const handleDemo = () => {
        loginDemo()
        navigate('/dashboard')
    }

    return (
        <div className="login-container">
            <div className="login-wrapper">

                {/* Logo */}
                <div className="login-logo-section">
                    <div className="login-logo-icon">
                        <Leaf size={32} color="#fff" />
                    </div>
                    <h1 className="login-title">OleaCare</h1>
                    <p className="login-subtitle">Smart Olive Grove Management</p>
                </div>

                {/* Card */}
                <div className="login-card">
                    <h2 className="login-card-title">Bon retour 👋</h2>

                    {/* ── Demo button ── */}
                    <button
                        type="button"
                        onClick={handleDemo}
                        style={{
                            width: '100%', padding: '13px 20px', marginBottom: 20,
                            borderRadius: 'var(--radius-sm)', cursor: 'pointer',
                            background: 'linear-gradient(135deg, rgba(255,183,77,0.15), rgba(255,183,77,0.07))',
                            border: '1.5px solid rgba(255,183,77,0.45)',
                            color: '#ffd54f', fontWeight: 700, fontSize: '0.9rem',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                            transition: 'all .2s', fontFamily: 'var(--font-en)'
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,183,77,0.22)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'linear-gradient(135deg, rgba(255,183,77,0.15), rgba(255,183,77,0.07))'}
                    >
                        <Zap size={16} /> Try Demo — No login needed
                    </button>

                    {/* Divider */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                            or sign in with your account
                        </span>
                        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                    </div>

                    {error && (
                        <div className="login-error-message" style={{ marginBottom: 16 }}>
                            ❌ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="login-form">
                        {/* Email */}
                        <div className="login-form-group">
                            <label className="login-form-label">Email</label>
                            <input
                                className="login-input"
                                type="email"
                                placeholder="farmer@example.com"
                                value={form.email}
                                autoComplete="email"
                                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                required
                            />
                        </div>

                        {/* Password */}
                        <div className="login-form-group">
                            <label className="login-form-label">Mot de passe</label>
                            <div className="login-password-wrapper">
                                <input
                                    className="login-input"
                                    type={showPw ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={form.password}
                                    autoComplete="current-password"
                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                    required
                                    style={{ paddingRight: 46 }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPw(v => !v)}
                                    className="login-password-toggle"
                                    tabIndex={-1}
                                >
                                    {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember me */}
                        <label style={{
                            display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer',
                            fontSize: '0.85rem', color: 'var(--text-secondary)', userSelect: 'none'
                        }}>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={e => setRememberMe(e.target.checked)}
                                style={{ width: 16, height: 16, accentColor: 'var(--green-500)', cursor: 'pointer' }}
                            />
                            Se souvenir de moi
                            <span style={{ marginLeft: 'auto', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                                {rememberMe ? '30 jours' : 'Session seulement'}
                            </span>
                        </label>

                        {/* Submit */}
                        <button
                            className="btn btn-primary login-submit-btn"
                            type="submit"
                            disabled={loading}
                            style={{ marginTop: 4 }}
                        >
                            {loading
                                ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Connexion…</>
                                : <><LogIn size={16} /> Sign In</>}
                        </button>
                    </form>

                    <p className="login-footer">
                        Pas encore de compte ?{' '}
                        <Link to="/register" className="login-footer-link">Créer un compte</Link>
                    </p>
                </div>

                <div className="login-demo-hint">
                    ⚡ <strong style={{ color: '#ffd54f' }}>"Try Demo"</strong> pour explorer sans backend.
                    <br />Pour un vrai compte: démarrez le backend sur le port 3000 puis inscrivez-vous.
                </div>
            </div>
        </div>
    )
}
