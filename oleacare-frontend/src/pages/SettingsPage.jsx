import { useAuth } from '../context/AuthContext'
import { User, Bell, Shield, Globe, Palette } from 'lucide-react'

export default function SettingsPage() {
    const { user } = useAuth()

    const Section = ({ icon, title, children }) => (
        <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid var(--border)' }}>
                {icon}
                <h2 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{title}</h2>
            </div>
            {children}
        </div>
    )

    const Row = ({ label, sub, children }) => (
        <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.04)', gap: 16
        }}>
            <div>
                <div style={{ fontSize: '0.875rem', fontWeight: 500 }}>{label}</div>
                {sub && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 2 }}>{sub}</div>}
            </div>
            {children}
        </div>
    )

    const Toggle = ({ defaultOn = false }) => {
        return (
            <label style={{ position: 'relative', display: 'inline-block', width: 40, height: 22, cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked={defaultOn} style={{ opacity: 0, width: 0, height: 0 }}
                    onChange={() => { }} />
                <span style={{
                    position: 'absolute', inset: 0, borderRadius: 22,
                    background: defaultOn ? 'var(--green-500)' : 'rgba(255,255,255,0.1)',
                    transition: '.2s'
                }}>
                    <span style={{
                        position: 'absolute', left: defaultOn ? 20 : 2, top: 2, width: 18, height: 18,
                        borderRadius: '50%', background: '#fff', transition: '.2s'
                    }} />
                </span>
            </label>
        )
    }

    return (
        <div className="page-body" style={{ maxWidth: 720 }}>
            <div style={{ marginBottom: 24 }}>
                <h1 style={{ fontSize: '1.3rem', fontWeight: 700 }}>⚙️ Settings</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 3 }}>Manage your account and preferences</p>
            </div>

            <Section icon={<User size={18} color="var(--green-400)" />} title="Profile">
                <Row label="Name" sub="Your display name">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                        {user?.first_name} {user?.last_name}
                    </span>
                </Row>
                <Row label="Email" sub="Login email">
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user?.email}</span>
                </Row>
                <Row label="Role" sub="Your access level">
                    <span className="badge badge-green">{user?.role || 'farmer'}</span>
                </Row>
                <Row label="Language" sub="Preferred UI language">
                    <select className="input" style={{ width: 'auto', padding: '6px 10px' }}>
                        <option value="ar">العربية</option>
                        <option value="fr">Français</option>
                        <option value="en">English</option>
                    </select>
                </Row>
            </Section>

            <Section icon={<Bell size={18} color="var(--amber)" />} title="Notifications">
                <Row label="Disease Alerts" sub="Get notified when disease is detected"><Toggle defaultOn /></Row>
                <Row label="Low Soil Moisture" sub="Alert when moisture drops below 25%"><Toggle defaultOn /></Row>
                <Row label="Harvest Reminders" sub="Notification 3 days before optimal harvest"><Toggle defaultOn /></Row>
                <Row label="Battery Warnings" sub="Alert when node battery drops below 3V"><Toggle defaultOn /></Row>
                <Row label="Daily Summary" sub="Daily report at 7:00 AM"><Toggle /></Row>
            </Section>

            <Section icon={<Shield size={18} color="var(--blue)" />} title="Security">
                <Row label="Change Password" sub="Update your login password">
                    <button className="btn btn-ghost" style={{ fontSize: '0.8rem', padding: '7px 14px' }}>Change</button>
                </Row>
                <Row label="Two-Factor Auth" sub="Extra security for your account">
                    <Toggle />
                </Row>
            </Section>

            <Section icon={<Globe size={18} color="var(--purple)" />} title="System">
                <Row label="Backend URL" sub="API server address">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'monospace' }}>
                        localhost:3000
                    </span>
                </Row>
                <Row label="MQTT Broker" sub="IoT data connection">
                    <span className="badge badge-green">● Connected</span>
                </Row>
                <Row label="AI Agent" sub="DeepSeek AI status">
                    <span className="badge badge-amber">API key needed</span>
                </Row>
                <Row label="App Version" sub="Current build">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>v1.0.0</span>
                </Row>
            </Section>
        </div>
    )
}
