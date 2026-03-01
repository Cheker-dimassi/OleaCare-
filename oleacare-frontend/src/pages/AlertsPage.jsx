import { useState } from 'react'
import { AlertTriangle, CheckCircle, Clock, Filter } from 'lucide-react'

const MOCK_ALERTS = [
    { id: 1, type: 'disease', urgency: 'high', title: 'Peacock Spot Detected', message: '12 trees in Parcel A show signs of Cycloconium oleaginum. Spray treatment recommended within 48h.', created_at: new Date(Date.now() - 1000 * 60 * 15), responded: false },
    { id: 2, type: 'irrigation', urgency: 'high', title: 'Critical Soil Moisture', message: 'Soil moisture dropped to 18% in Parcel B (threshold: 25%). Immediate irrigation required.', created_at: new Date(Date.now() - 1000 * 60 * 45), responded: false },
    { id: 3, type: 'soil', urgency: 'medium', title: 'Soil pH Slightly Acidic', message: 'pH reading 5.8 in Node 3. Optimal range is 6.0–8.0. Consider adding lime to adjust soil acidity.', created_at: new Date(Date.now() - 1000 * 60 * 120), responded: false },
    { id: 4, type: 'battery', urgency: 'medium', title: 'Low Battery on Node 3', message: 'Battery voltage at 2.9V. Sensor may go offline within 24–48 hours. Clean solar panel or replace battery.', created_at: new Date(Date.now() - 1000 * 60 * 180), responded: false },
    { id: 5, type: 'disease', urgency: 'low', title: 'Olive Fly Activity Detected', message: 'Camera images show early signs of Bactrocera oleae activity. Monitor closely. Traps recommended.', created_at: new Date(Date.now() - 1000 * 60 * 60 * 6), responded: true },
    { id: 6, type: 'weather', urgency: 'low', title: 'Rain Forecast Tomorrow', message: '15% chance of rain tomorrow morning. Delay irrigation if planned.', created_at: new Date(Date.now() - 1000 * 60 * 60 * 10), responded: true },
]

const URGENCY_CONFIG = {
    high: { color: 'var(--red)', bg: 'rgba(239,83,80,0.08)', icon: '🔴', badge: 'badge-red' },
    medium: { color: 'var(--amber)', bg: 'rgba(255,183,77,0.08)', icon: '🟡', badge: 'badge-amber' },
    low: { color: 'var(--green-400)', bg: 'rgba(82,183,136,0.08)', icon: '🟢', badge: 'badge-green' },
}

const TYPE_ICONS = { disease: '🦠', irrigation: '💧', soil: '🌱', battery: '🔋', weather: '🌤️' }

function timeAgo(date) {
    const diff = Date.now() - new Date(date)
    const m = Math.floor(diff / 60000)
    if (m < 1) return 'Just now'
    if (m < 60) return `${m}m ago`
    return `${Math.floor(m / 60)}h ago`
}

export default function AlertsPage() {
    const [alerts, setAlerts] = useState(MOCK_ALERTS)
    const [filter, setFilter] = useState('all')

    const visible = filter === 'all' ? alerts
        : filter === 'active' ? alerts.filter(a => !a.responded)
            : filter === 'high' ? alerts.filter(a => a.urgency === 'high')
                : alerts.filter(a => a.responded)

    const markDone = id => setAlerts(prev => prev.map(a => a.id === id ? { ...a, responded: true } : a))

    const counts = {
        active: alerts.filter(a => !a.responded).length,
        high: alerts.filter(a => a.urgency === 'high' && !a.responded).length,
    }

    return (
        <div className="page-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🔔 Alerts & Notifications</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 3 }}>
                        {counts.active} active · {counts.high} critical
                    </p>
                </div>
            </div>

            {/* Summary cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
                {[
                    { label: 'Total', value: alerts.length, color: 'var(--text-primary)', icon: '🔔' },
                    { label: 'Active', value: counts.active, color: 'var(--amber)', icon: '⚠️' },
                    { label: 'Critical', value: counts.high, color: 'var(--red)', icon: '🔴' },
                    { label: 'Resolved', value: alerts.filter(a => a.responded).length, color: 'var(--green-400)', icon: '✅' },
                ].map(c => (
                    <div key={c.label} className="card" style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: 4 }}>{c.icon}</div>
                        <div style={{ fontSize: '1.6rem', fontWeight: 700, color: c.color }}>{c.value}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{c.label}</div>
                    </div>
                ))}
            </div>

            {/* Filter bar */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {['all', 'active', 'high', 'resolved'].map(f => (
                    <button key={f} onClick={() => setFilter(f)}
                        className="btn" style={{
                            padding: '7px 16px', fontSize: '0.8rem',
                            background: filter === f ? 'rgba(168,230,163,0.12)' : 'transparent',
                            border: `1px solid ${filter === f ? 'var(--border-active)' : 'var(--border)'}`,
                            color: filter === f ? 'var(--green-200)' : 'var(--text-muted)'
                        }}>
                        {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                ))}
            </div>

            {/* Alert list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {visible.length === 0 && (
                    <div className="card" style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                        <div style={{ fontSize: '2rem', marginBottom: 10 }}>✅</div>
                        No alerts in this category
                    </div>
                )}
                {visible.map(a => {
                    const cfg = URGENCY_CONFIG[a.urgency]
                    return (
                        <div key={a.id} className="card fade-up" style={{
                            borderLeft: `3px solid ${cfg.color}`,
                            background: a.responded ? 'rgba(255,255,255,0.02)' : cfg.bg,
                            opacity: a.responded ? 0.65 : 1
                        }}>
                            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                                <div style={{ fontSize: '1.6rem', flexShrink: 0 }}>{TYPE_ICONS[a.type] || '⚠️'}</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{a.title}</span>
                                        <span className={`badge ${cfg.badge}`}>{cfg.icon} {a.urgency}</span>
                                        {a.responded && <span className="badge badge-green"><CheckCircle size={10} /> resolved</span>}
                                        <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Clock size={12} />{timeAgo(a.created_at)}
                                        </span>
                                    </div>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{a.message}</p>
                                </div>
                                {!a.responded && (
                                    <button className="btn btn-ghost" onClick={() => markDone(a.id)}
                                        style={{ flexShrink: 0, fontSize: '0.78rem', padding: '6px 12px' }}>
                                        <CheckCircle size={13} /> Mark done
                                    </button>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
