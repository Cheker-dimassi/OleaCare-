// Sensor history page — shows 24h readings in detail tables + charts
import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'
import { RefreshCw, Activity } from 'lucide-react'

const MOCK_HISTORY = Array.from({ length: 24 }, (_, i) => ({
    time: `${i.toString().padStart(2, '0')}:00`,
    moisture: +(35 + Math.sin(i / 4) * 15 + Math.random() * 5).toFixed(1),
    temperature: +(22 + Math.sin(i / 6) * 5 + Math.random() * 2).toFixed(1),
    humidity: +(58 + Math.cos(i / 5) * 12 + Math.random() * 4).toFixed(1),
    light: i >= 6 && i <= 20 ? +(30000 + Math.sin((i - 6) / 14 * Math.PI) * 30000 + Math.random() * 3000).toFixed(0) : 0,
    soil_ph: +(7.0 + (Math.random() - 0.5) * 0.4).toFixed(2),
    pressure: +(1012 + Math.random() * 5).toFixed(1),
}))

const ChartTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div className="glass" style={{ padding: '10px 14px', borderRadius: 10, fontSize: '0.78rem' }}>
            <div style={{ color: 'var(--text-secondary)', marginBottom: 6, fontWeight: 600 }}>{label}</div>
            {payload.map(p => (
                <div key={p.name} style={{ color: p.color, marginBottom: 2 }}>
                    {p.name}: <strong>{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</strong>
                </div>
            ))}
        </div>
    )
}

function SensorChart({ title, data, series, unit }) {
    return (
        <div className="card">
            <h3 style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 16 }}>{title}</h3>
            <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={data}>
                    <defs>
                        {series.map(s => (
                            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={s.color} stopOpacity={0.25} />
                                <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                            </linearGradient>
                        ))}
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="time" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} interval={3} />
                    <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<ChartTooltip />} />
                    <Legend wrapperStyle={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }} />
                    {series.map(s => (
                        <Area key={s.key} type="monotone" dataKey={s.key} name={s.name}
                            stroke={s.color} strokeWidth={2} fill={`url(#grad-${s.key})`} />
                    ))}
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export default function SensorsPage() {
    const [data, setData] = useState(MOCK_HISTORY)
    const [loading, setLoading] = useState(false)

    // Latest values (last row)
    const latest = data[data.length - 1] || {}

    const cards = [
        { label: 'Soil Moisture', value: `${latest.moisture}%`, icon: '💧', color: 'var(--blue)', bg: 'rgba(66,165,245,0.12)' },
        { label: 'Soil pH', value: latest.soil_ph, icon: '🧪', color: 'var(--amber)', bg: 'rgba(255,183,77,0.12)' },
        { label: 'Air Temp', value: `${latest.temperature}°C`, icon: '🌡️', color: 'var(--red)', bg: 'rgba(239,83,80,0.12)' },
        { label: 'Air Humidity', value: `${latest.humidity}%`, icon: '💨', color: 'var(--green-400)', bg: 'rgba(82,183,136,0.12)' },
        { label: 'Light', value: `${(latest.light / 1000).toFixed(0)}k lux`, icon: '☀️', color: '#ffd54f', bg: 'rgba(255,213,79,0.12)' },
        { label: 'Pressure', value: `${latest.pressure} hPa`, icon: '🌍', color: 'var(--purple)', bg: 'rgba(171,71,188,0.12)' },
    ]

    return (
        <div className="page-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
                <div>
                    <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>📡 Sensor Data</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 3 }}>
                        BME280 · RS485 Soil · BH1750 · Last 24 hours
                    </p>
                </div>
                <button className="btn btn-ghost" onClick={() => setData([...MOCK_HISTORY])} disabled={loading}>
                    <RefreshCw size={14} className={loading ? 'spinning' : ''} /> Refresh
                </button>
            </div>

            {/* Current readings */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12, marginBottom: 24 }}>
                {cards.map(c => (
                    <div key={c.label} className="card" style={{ padding: 16, textAlign: 'center' }}>
                        <div style={{ fontSize: '1.6rem', marginBottom: 6 }}>{c.icon}</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 700, color: c.color }}>{c.value}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 3 }}>{c.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid-2" style={{ marginBottom: 24 }}>
                <SensorChart title="💧 Soil Moisture & Humidity (24h)" data={data}
                    series={[
                        { key: 'moisture', name: 'Soil Moisture %', color: 'var(--blue)' },
                        { key: 'humidity', name: 'Air Humidity %', color: 'var(--green-400)' },
                    ]} />
                <SensorChart title="🌡️ Temperature (24h)" data={data}
                    series={[{ key: 'temperature', name: 'Air Temp °C', color: 'var(--red)' }]} />
            </div>
            <div className="grid-2">
                <SensorChart title="☀️ Light Intensity (24h)" data={data}
                    series={[{ key: 'light', name: 'Light (lux)', color: '#ffd54f' }]} />
                <SensorChart title="🧪 Soil pH (24h)" data={data}
                    series={[{ key: 'soil_ph', name: 'pH', color: 'var(--amber)' }]} />
            </div>
        </div>
    )
}
