// Simple map placeholder — shows farm parcels as an interactive grid
// In production, replace with Leaflet or Mapbox
import { useState } from 'react'
import { MapPin, Layers } from 'lucide-react'

const PARCELS = [
    { id: 'A', name: 'Parcel A – North', area: 2.1, trees: 110, health: 9, moisture: 52, disease: 'None', position: { top: '10%', left: '20%', w: 160, h: 120 } },
    { id: 'B', name: 'Parcel B – East', area: 1.8, trees: 95, health: 5, moisture: 18, disease: 'Peacock Spot', position: { top: '10%', left: '55%', w: 140, h: 130 } },
    { id: 'C', name: 'Parcel C – South', area: 2.6, trees: 135, health: 8, moisture: 45, disease: 'None', position: { top: '50%', left: '15%', w: 180, h: 140 } },
    { id: 'D', name: 'Parcel D – West', area: 2.0, trees: 80, health: 7, moisture: 38, disease: 'None', position: { top: '52%', left: '55%', w: 150, h: 130 } },
]

const healthColor = h => h >= 8 ? 'var(--green-400)' : h >= 5 ? 'var(--amber)' : 'var(--red)'

export default function MapPage() {
    const [selected, setSelected] = useState(null)

    return (
        <div className="page-body">
            <div style={{ marginBottom: 24 }}>
                <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>🗺️ Farm Map</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 3 }}>
                    Click a parcel to see details
                </p>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* Map area */}
                <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', height: 420 }}>
                    {/* Background grid (simulated terrain) */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 49px, rgba(255,255,255,0.03) 50px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 49px, rgba(255,255,255,0.03) 50px)',
                        backgroundSize: '50px 50px'
                    }} />

                    {/* Farm boundary */}
                    <div style={{
                        position: 'absolute', inset: 16, border: '2px dashed var(--border-active)',
                        borderRadius: 12, background: 'rgba(45,106,79,0.05)'
                    }}>
                        <div style={{ padding: '8px 12px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            🧭 Farm – Sfax Region · 8.5 ha
                        </div>
                    </div>

                    {/* Parcels */}
                    {PARCELS.map(p => {
                        const isSel = selected?.id === p.id
                        const borderColor = p.health >= 8 ? 'var(--green-500)' : p.health >= 5 ? 'var(--amber)' : 'var(--red)'
                        return (
                            <div key={p.id}
                                onClick={() => setSelected(p)}
                                style={{
                                    position: 'absolute',
                                    top: p.position.top, left: p.position.left,
                                    width: p.position.w, height: p.position.h,
                                    border: `2px solid ${borderColor}`,
                                    background: isSel ? `${borderColor}25` : `${borderColor}10`,
                                    borderRadius: 10, cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
                                    transition: 'all .2s',
                                    boxShadow: isSel ? `0 0 20px ${borderColor}40` : 'none'
                                }}
                            >
                                <div style={{ fontSize: '1.2rem' }}>🌳</div>
                                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 4 }}>
                                    Parcel {p.id}
                                </div>
                                <div style={{ fontSize: '0.7rem', color: borderColor }}>{p.trees} trees</div>
                                {p.disease !== 'None' && (
                                    <div style={{ fontSize: '0.65rem', color: 'var(--red)', marginTop: 2 }}>⚠️ {p.disease}</div>
                                )}
                            </div>
                        )
                    })}

                    {/* Sensor nodes */}
                    {[{ top: '30%', left: '38%' }, { top: '65%', left: '42%' }].map((pos, i) => (
                        <div key={i} style={{
                            position: 'absolute', top: pos.top, left: pos.left,
                            width: 20, height: 20, borderRadius: '50%',
                            background: 'var(--blue)', border: '2px solid #fff',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '0.6rem', cursor: 'default', zIndex: 10
                        }} title={`LoRa Node ${i + 1}`}>
                            📡
                        </div>
                    ))}
                </div>

                {/* Parcel details panel */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {selected ? (
                        <div className="card fade-up">
                            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 16 }}>{selected.name}</h3>
                            {[
                                ['📏 Area', `${selected.area} ha`],
                                ['🌳 Trees', selected.trees],
                                ['💧 Soil Moisture', `${selected.moisture}%`],
                                ['🏥 Health Score', `${selected.health}/10`],
                                ['🦠 Disease', selected.disease],
                            ].map(([k, v]) => (
                                <div key={k} style={{
                                    display: 'flex', justifyContent: 'space-between', padding: '10px 0',
                                    borderBottom: '1px solid var(--border)', fontSize: '0.85rem'
                                }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{k}</span>
                                    <span style={{
                                        fontWeight: 600, color: k === '🦠 Disease' && v !== 'None' ? 'var(--red)' :
                                            k === '🏥 Health Score' ? healthColor(selected.health) : 'var(--text-primary)'
                                    }}>{v}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                            <MapPin size={32} style={{ opacity: 0.4, marginBottom: 12 }} />
                            <p>Click a parcel on the map to see details</p>
                        </div>
                    )}

                    {/* All parcels list */}
                    <div className="card">
                        <h3 style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 14, color: 'var(--text-secondary)' }}>
                            <Layers size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                            All Parcels
                        </h3>
                        {PARCELS.map(p => (
                            <div key={p.id}
                                onClick={() => setSelected(p)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                                    borderBottom: '1px solid var(--border)', cursor: 'pointer',
                                    opacity: selected?.id === p.id ? 1 : 0.75
                                }}>
                                <div style={{ width: 10, height: 10, borderRadius: '50%', background: healthColor(p.health), flexShrink: 0 }} />
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</div>
                                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{p.trees} trees · {p.area} ha</div>
                                </div>
                                <span className={`badge ${p.health >= 8 ? 'badge-green' : p.health >= 5 ? 'badge-amber' : 'badge-red'}`}>
                                    {p.health}/10
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
