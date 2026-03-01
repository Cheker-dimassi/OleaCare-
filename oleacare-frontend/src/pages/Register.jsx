import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Leaf, UserPlus } from 'lucide-react'

export default function Register() {
    const [form, setForm] = useState({
        first_name: '', last_name: '',
        email: '', password: '', phone: ''
    })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { register } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (form.password.length < 6) {
            return setError('Le mot de passe doit contenir au moins 6 caractères.')
        }

        setLoading(true)
        try {
            await register({
                first_name: form.first_name,
                last_name: form.last_name,
                email: form.email,
                password: form.password,
                phone_number: form.phone || undefined,
                language: 'fr',
            })
            navigate('/dashboard')
        } catch (err) {
            const msg = err.response?.data?.message
                || err.response?.data?.error
                || 'Erreur lors de la création du compte'
            setError(msg)
        } finally {
            setLoading(false)
        }
    }

    const field = (key, label, type = 'text', placeholder = '', required = true) => (
        <div className="register-form-group">
            <label className="register-form-label">{label}</label>
            <input
                className="register-input"
                type={type}
                placeholder={placeholder}
                value={form[key]}
                autoComplete={type === 'password' ? 'new-password' : type === 'email' ? 'email' : 'off'}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                required={required}
            />
        </div>
    )

    return (
        <div className="register-container">
            <div className="register-wrapper">

                {/* Logo */}
                <div className="register-logo-section">
                    <div className="register-logo-icon">
                        <Leaf size={28} color="#fff" />
                    </div>
                    <h1 className="register-title">Créer un compte</h1>
                    <p className="register-subtitle">Rejoignez OleaCare aujourd'hui</p>
                </div>

                {/* Card */}
                <div className="register-card">

                    {error && (
                        <div className="register-error-message">
                            ❌ {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="register-form">
                        {/* Name row */}
                        <div className="register-name-grid">
                            {field('first_name', 'Prénom', 'text', 'Ahmed')}
                            {field('last_name', 'Nom', 'text', 'Ben Ali')}
                        </div>

                        {field('email', 'Email', 'email', 'farmer@example.com')}
                        {field('password', 'Mot de passe (min. 6 caractères)', 'password', '••••••••')}
                        {field('phone', 'Téléphone (optionnel)', 'tel', '+216 XX XXX XXX', false)}

                        <button
                            className="btn btn-primary register-submit-btn"
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Création…</>
                                : <><UserPlus size={16} /> Créer le compte</>}
                        </button>
                    </form>

                    <p className="register-footer">
                        Vous avez déjà un compte ?{' '}
                        <Link to="/login" className="register-footer-link">Se connecter</Link>
                    </p>
                </div>

                <div className="login-demo-hint" style={{ marginTop: 18 }}>
                    ⚠️ L'inscription nécessite que le backend soit démarré sur le port 3000.
                </div>
            </div>
        </div>
    )
}
