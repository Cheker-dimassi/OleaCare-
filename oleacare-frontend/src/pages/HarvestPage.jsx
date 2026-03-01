import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import { TrendingUp, Droplets, Star, DollarSign } from 'lucide-react'

const YEARS = [
    { year: '2020', liters: 620, quality: 'Virgin', revenue: 18600, oil_pct: 17 },
    { year: '2021', liters: 710, quality: 'Extra Virgin', revenue: 23430, oil_pct: 18.5 },
    { year: '2022', liters: 680, quality: 'Virgin', revenue: 20400, oil_pct: 17.8 },
    { year: '2023', liters: 790, quality: 'Extra Virgin', revenue: 26070, oil_pct: 19.2 },
    { year: '2024', liters: 840, quality: 'Extra Virgin', revenue: 28560, oil_pct: 19.8 },
]

const PREDICTION = {
    optimal_date: 'November 22, 2025',
    predicted_oil_liters: 890,
    quality: 'Extra Virgin',
    expected_revenue: 30260,
    oil_percentage: 20.1,
    maturity_index: 7.8,
    recommendation: 'Harvest between Nov 18–28 for maximum oil quality. Avoid harvesting after rain (wait 48h). Morning harvest preferred for lower oxidation.',
    days_until_harvest: Math.ceil((new Date('2025-11-22') - new Date()) / 86400000)
}

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div className="glass" style={{ padding: '10px 14px', borderRadius: 10, fontSize: '0.8rem' }}>
            <div style={{ color: 'var(--text-secondary)', marginBottom: 6 }}>{label}</div>
            {payload.map(p => (
                <div key={p.name} style={{ color: p.fill || 'var(--green-400)', marginBottom: 2 }}>
                    {p.name}: <strong>{p.value.toLocaleString()}</strong>
                </div>
            ))}
        </div>
    )
}

export default function HarvestPage() {
    const maxRevenue = Math.max(...YEARS.map(y => y.revenue))

    return (
        <div className="page-body">
            <div style={{ marginBottom: 24 }}>
                <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🫒 Harvest & Yield Analytics</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 3 }}>
                    Historical records + AI prediction for the upcoming harvest
                </p>
            </div>

            {/* Prediction card */}
            <div className="card fade-up" style={{
                marginBottom: 24, padding: 28,
                background: 'linear-gradient(135deg, rgba(45,106,79,0.2), rgba(64,145,108,0.08))',
                borderColor: 'var(--border-active)'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                    <div style={{ fontSize: '2.4rem' }}>🤖</div>
                    <div>
                        <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--green-200)' }}>AI Harvest Prediction 2025</h2>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Based on maturity index, weather forecast & historical data</p>
                    </div>
                    {PREDICTION.days_until_harvest > 0 && (
                        <div style={{
                            marginLeft: 'auto', textAlign: 'center', background: 'rgba(168,230,163,0.1)',
                            border: '1px solid var(--border-active)', borderRadius: 12, padding: '10px 20px'
                        }}>
                            <div style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--green-200)' }}>{PREDICTION.days_until_harvest}</div>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>days until harvest</div>
                        </div>
                    )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 16, marginBottom: 20 }}>
                    {[
                        ['📅 Optimal Date', PREDICTION.optimal_date, 'var(--green-200)'],
                        ['🫙 Oil Expected', `${PREDICTION.predicted_oil_liters} L`, 'var(--blue)'],
                        ['⭐ Quality', PREDICTION.quality, 'var(--amber)'],
                        ['💰 Revenue', `${PREDICTION.expected_revenue.toLocaleString()} TND`, 'var(--green-400)'],
                        ['📊 Oil %', `${PREDICTION.oil_percentage}%`, 'var(--purple)'],
                    ].map(([k, v, c]) => (
                        <div key={k} className="card" style={{ textAlign: 'center', padding: 16 }}>
                            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 6 }}>{k}</div>
                            <div style={{ fontSize: '1.0rem', fontWeight: 700, color: c }}>{v}</div>
                        </div>
                    ))}
                </div>

                <div style={{
                    background: 'rgba(255,183,77,0.07)', border: '1px solid rgba(255,183,77,0.2)',
                    borderRadius: 10, padding: '12px 16px', fontSize: '0.85rem', color: 'var(--text-secondary)'
                }}>
                    💡 <strong style={{ color: 'var(--amber)' }}>Recommendation:</strong> {PREDICTION.recommendation}
                </div>
            </div>

            {/* Historical charts */}
            <div className="grid-2">
                <div className="card">
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 18 }}>🛢️ Oil Production (Liters)</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={YEARS} barSize={32}>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                            <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="liters" name="Liters" radius={[6, 6, 0, 0]}>
                                {YEARS.map((y, i) => (
                                    <Cell key={i} fill={y.year === '2024' ? 'var(--green-400)' : 'var(--green-700)'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 18 }}>💰 Revenue (TND)</h3>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={YEARS} barSize={32}>
                            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                            <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false}
                                tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="revenue" name="TND" radius={[6, 6, 0, 0]}>
                                {YEARS.map((y, i) => (
                                    <Cell key={i} fill={y.revenue === maxRevenue ? 'var(--amber)' : 'rgba(255,183,77,0.5)'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Historical table */}
            <div className="card" style={{ marginTop: 20 }}>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 16 }}>📋 Harvest Records</h3>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                {['Year', 'Oil Liters', 'Oil %', 'Quality', 'Revenue (TND)'].map(h => (
                                    <th key={h} style={{
                                        padding: '10px 14px', textAlign: 'left', color: 'var(--text-muted)',
                                        fontWeight: 600, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '.05em'
                                    }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {[...YEARS].reverse().map(y => (
                                <tr key={y.year} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                    <td style={{ padding: '12px 14px', fontWeight: 600 }}>{y.year}</td>
                                    <td style={{ padding: '12px 14px', color: 'var(--blue)' }}>{y.liters} L</td>
                                    <td style={{ padding: '12px 14px', color: 'var(--green-400)' }}>{y.oil_pct}%</td>
                                    <td style={{ padding: '12px 14px' }}>
                                        <span className={`badge ${y.quality.includes('Extra') ? 'badge-green' : 'badge-amber'}`}>
                                            {y.quality === 'Extra Virgin' ? '⭐ Extra Virgin' : '✅ Virgin'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--amber)' }}>
                                        {y.revenue.toLocaleString()} TND
                                    </td>
                                </tr>
                            ))}
                            {/* Prediction row */}
                            <tr style={{ background: 'rgba(168,230,163,0.05)', borderTop: '2px solid var(--border-active)' }}>
                                <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--green-200)' }}>2025 🤖</td>
                                <td style={{ padding: '12px 14px', color: 'var(--blue)', fontWeight: 700 }}>{PREDICTION.predicted_oil_liters} L</td>
                                <td style={{ padding: '12px 14px', color: 'var(--green-400)', fontWeight: 700 }}>{PREDICTION.oil_percentage}%</td>
                                <td style={{ padding: '12px 14px' }}><span className="badge badge-green">⭐ Extra Virgin</span></td>
                                <td style={{ padding: '12px 14px', fontWeight: 700, color: 'var(--amber)' }}>
                                    {PREDICTION.expected_revenue.toLocaleString()} TND
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
