import { useState, useEffect } from 'react'
import { dashboardAPI } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { TrendingUp, TrendingDown, RefreshCw, MessageSquare } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

// ── Mock data (used when backend is offline) ──────────────────────────────────
const MOCK = {
    harvest: {
        predicted_oil_liters: 840,
        quality: 'Extra Virgin',
        expected_revenue: 28500,
        optimal_date: '2025-11-22',
        oil_percentage: 19.8,
        maturity_index: 7.8,
        days_until_harvest: 268,
    },
    lastYear: {
        oil_liters: 780,
        quality: 'Virgin',
        revenue: 24180,
    },
    alerts: [
        { type: 'disease', message: 'Maladie détectée sur 8 arbres', urgency: 'high' },
        { type: 'irrigation', message: 'Sol trop sec dans la Parcelle B', urgency: 'medium' },
    ],
    farmName: 'Ferme Sfax'
}

// ── Quality badge config ──────────────────────────────────────────────────────
const QUALITY_CONFIG = {
    'Extra Virgin': {
        icon: '⭐⭐⭐',
        label: 'Extra Vierge',
        sub: 'Meilleure qualité — Prix maximum',
        color: '#ffd54f',
        bg: 'rgba(255,213,79,0.12)',
        border: 'rgba(255,213,79,0.3)'
    },
    'Virgin': {
        icon: '⭐⭐',
        label: 'Vierge',
        sub: 'Bonne qualité',
        color: 'var(--green-400)',
        bg: 'rgba(82,183,136,0.1)',
        border: 'rgba(82,183,136,0.3)'
    },
    'Lampante': {
        icon: '⭐',
        label: 'Lampante',
        sub: 'Qualité faible — Prix réduit',
        color: 'var(--red)',
        bg: 'rgba(239,83,80,0.1)',
        border: 'rgba(239,83,80,0.3)'
    },
}

// ── Diff indicator (vs last year) ────────────────────────────────────────────
function Diff({ current, previous, unit = '', prefix = '' }) {
    if (!previous || previous === 0) return null
    const pct = ((current - previous) / previous * 100).toFixed(0)
    const up = current >= previous
    return (
        <span className={`dashboard-metric-diff ${up ? 'up' : 'down'}`}>
            {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {up ? '+' : ''}{pct}% vs 2024
        </span>
    )
}

// ── Big metric card ───────────────────────────────────────────────────────────
function MetricCard({ emoji, title, value, unit, sub, diff, color = 'var(--green-200)',
    bg = 'rgba(168,230,163,0.06)', border = 'var(--border)', children }) {
    return (
        <div className="dashboard-metric-card" style={{ background: bg, borderColor: border }}>
            <div className="dashboard-metric-emoji">{emoji}</div>
            <div className="dashboard-metric-label">{title}</div>
            <div className="dashboard-metric-value" style={{ color }}>
                {value}
                {unit && <span className="dashboard-metric-unit">{unit}</span>}
            </div>
            <div className="dashboard-metric-sub">{sub}</div>
            {diff}
            {children}
        </div>
    )
}

export default function Dashboard() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const farmId = user?.farm_id || 'demo'

    const load = async () => {
        setLoading(true)
        try {
            const res = await dashboardAPI.get(farmId)
            setData(res.data)
        } catch {
            setData(MOCK)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, [])

    if (loading && !data) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
            <div style={{ textAlign: 'center' }}>
                <div className="spinner" style={{ margin: '0 auto 16px' }} />
                <p style={{ color: 'var(--text-muted)' }}>Chargement…</p>
            </div>
        </div>
    )

    const h = data?.harvest || MOCK.harvest
    const last = data?.lastYear || MOCK.lastYear
    const alerts = data?.alerts || MOCK.alerts
    const fname = data?.farmName || MOCK.farmName
    const qConf = QUALITY_CONFIG[h.quality] || QUALITY_CONFIG['Virgin']

    const criticalAlerts = alerts.filter(a => a.urgency === 'high')
    const daysLeft = h.days_until_harvest > 0 ? h.days_until_harvest : null

    return (
        <div className="page-body" style={{ maxWidth: 1100 }}>

            {/* ── Greeting ──────────────────────────────────────── */}
            <div className="dashboard-greeting-section">
                <div className="dashboard-greeting-text">
                    <h1 className="dashboard-greeting-title">
                        🌿 Bonjour, {user?.first_name || 'Agriculteur'} !
                    </h1>
                    <p className="dashboard-greeting-farm">{fname}</p>
                </div>
                <div className="dashboard-action-buttons">
                    <button className="btn btn-ghost" onClick={load} disabled={loading} style={{ fontSize: '0.82rem' }}>
                        <RefreshCw size={14} className={loading ? 'spinning' : ''} />
                        Actualiser
                    </button>
                    <button className="btn btn-primary" onClick={() => navigate('/agent')} style={{ fontSize: '0.82rem' }}>
                        <MessageSquare size={14} /> Demander à OleaBot
                    </button>
                </div>
            </div>

            {/* ── Urgent alert banner ────────────────────────────── */}
            {criticalAlerts.length > 0 && (
                <div className="dashboard-alert-banner">
                    <div className="dashboard-alert-icon">⚠️</div>
                    <div className="dashboard-alert-content">
                        <div className="dashboard-alert-title">
                            {criticalAlerts.length} alerte{criticalAlerts.length > 1 ? 's' : ''} urgente{criticalAlerts.length > 1 ? 's' : ''}
                        </div>
                        <div className="dashboard-alert-message">
                            {criticalAlerts.map(a => a.message).join(' · ')}
                        </div>
                    </div>
                    <button className="btn dashboard-alert-button" onClick={() => navigate('/alerts')}>
                        Voir les alertes →
                    </button>
                </div>
            )}

            {/* ── 3 main metric cards ────────────────────────────── */}
            <div className="dashboard-metric-grid">

                {/* 1 — Harvest quantity */}
                <MetricCard
                    emoji="🫙"
                    title="Quantité d'huile prévue"
                    value={h.predicted_oil_liters?.toLocaleString('fr-TN') ?? '–'}
                    unit="litres"
                    sub={`Taux d'huile: ${h.oil_percentage ?? '–'}% · ${h.maturity_index ?? '–'}/10 maturité`}
                    color="var(--blue)"
                    bg="rgba(66,165,245,0.06)"
                    border="rgba(66,165,245,0.2)"
                    diff={<Diff current={h.predicted_oil_liters} previous={last.oil_liters} unit="L" />}
                />

                {/* 2 — Quality */}
                <div className="dashboard-metric-card" style={{ background: qConf.bg, borderColor: qConf.border }}>
                    <div className="dashboard-metric-emoji">🫒</div>
                    <div className="dashboard-metric-label">Qualité de l'huile</div>
                    <div style={{ fontSize: '2.2rem', fontWeight: 800, color: qConf.color, lineHeight: 1.2, marginTop: 4 }}>
                        {qConf.label}
                    </div>
                    <div style={{ fontSize: '1.6rem', letterSpacing: 2 }}>{qConf.icon}</div>
                    <div className="dashboard-metric-sub">{qConf.sub}</div>
                    {last.quality !== h.quality && (
                        <span className="dashboard-metric-diff up" style={{ marginTop: 6 }}>
                            <TrendingUp size={12} /> Meilleure que 2024 ({last.quality})
                        </span>
                    )}
                </div>

                {/* 3 — Estimated income */}
                <MetricCard
                    emoji="💰"
                    title="Revenu estimé"
                    value={h.expected_revenue?.toLocaleString('fr-TN') ?? '–'}
                    unit="TND"
                    sub="Prix moyen huile extra vierge: 34 TND/L"
                    color="#ffd54f"
                    bg="rgba(255,213,79,0.06)"
                    border="rgba(255,213,79,0.25)"
                    diff={<Diff current={h.expected_revenue} previous={last.revenue} />}
                />
            </div>

            {/* ── Harvest countdown ──────────────────────────────── */}
            <div className="dashboard-harvest-countdown">
                <div className="dashboard-countdown-number">
                    <div className="dashboard-countdown-value">{daysLeft ?? '–'}</div>
                    <div className="dashboard-countdown-label">
                        {daysLeft ? 'jours restants' : 'Période de récolte!'}
                    </div>
                </div>

                <div className="dashboard-countdown-divider" />

                <div className="dashboard-countdown-content">
                    <div className="dashboard-countdown-title">📅 Date optimale de récolte</div>
                    <div className="dashboard-countdown-date">
                        {h.optimal_date
                            ? new Date(h.optimal_date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
                            : '–'}
                    </div>
                    <div className="dashboard-countdown-note">
                        🌡️ Récoltez à cette date pour une huile Extra Vierge et un revenu maximal.
                        Évitez de récolter après la pluie (attendre 48h).
                    </div>
                </div>

                <div className="dashboard-maturity-box">
                    <div className="dashboard-maturity-label">Indice maturité</div>
                    <div className="dashboard-maturity-value">{h.maturity_index ?? '–'}</div>
                    <div className="dashboard-maturity-max">/ 10</div>
                    <div className="dashboard-progress-bar">
                        <div className="dashboard-progress-fill" style={{
                            width: `${(h.maturity_index ?? 0) / 10 * 100}%`
                        }} />
                    </div>
                </div>
            </div>

            {/* ── Motivational comparison strip ─────────────────── */}
            <div className="dashboard-comparison-grid">
                {[
                    { label: 'Litres prévus', current: h.predicted_oil_liters, prev: last.oil_liters, unit: 'L', icon: '🫙' },
                    { label: 'Qualité', current: h.quality === 'Extra Virgin' ? 2 : 1, prev: last.quality === 'Extra Virgin' ? 2 : 1, unit: '', icon: '🫒', isQuality: true, curLabel: h.quality, prevLabel: last.quality },
                    { label: 'Revenu prévu', current: h.expected_revenue, prev: last.revenue, unit: 'TND', icon: '💰' },
                ].map((row, i) => {
                    const up = row.current >= row.prev
                    return (
                        <div key={i} className="card dashboard-comparison-item">
                            <div className="dashboard-comparison-emoji">{row.icon}</div>
                            <div style={{ flex: 1 }}>
                                <div className="dashboard-comparison-label">{row.label}</div>
                                <div>
                                    <span className="dashboard-comparison-current">
                                        {row.isQuality ? row.curLabel : `${row.current?.toLocaleString('fr-TN')} ${row.unit}`}
                                    </span>
                                    <span className="dashboard-comparison-previous">
                                        {row.isQuality ? `(2024: ${row.prevLabel})` : `(2024: ${row.prev?.toLocaleString('fr-TN')} ${row.unit})`}
                                    </span>
                                </div>
                            </div>
                            <div className={`dashboard-comparison-icon ${up ? 'up' : 'down'}`}>
                                {up ? <TrendingUp size={16} color="var(--green-400)" /> : <TrendingDown size={16} color="var(--red)" />}
                            </div>
                        </div>
                    )
                })}
            </div>

            {/* ── Ask OleaBot CTA ───────────────────────────────── */}
            <div className="dashboard-cta-section">
                <div className="dashboard-cta-emoji">🤖</div>
                <div className="dashboard-cta-content">
                    <div className="dashboard-cta-title">Des questions sur votre récolte?</div>
                    <div className="dashboard-cta-description">
                        OleaBot peut répondre en arabe ou en français — maladies, irrigation, quand récolter.
                    </div>
                </div>
                <button className="btn btn-primary" onClick={() => navigate('/agent')}>
                    <MessageSquare size={15} /> Parler à OleaBot
                </button>
            </div>

        </div>
    )
}
