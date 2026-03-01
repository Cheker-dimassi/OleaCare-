import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    LayoutDashboard, MessageSquare, Bell, Map, Droplets,
    BarChart2, Settings, LogOut, Leaf
} from 'lucide-react'

const links = [
    { to: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { to: '/sensors', icon: <Droplets size={18} />, label: 'Sensors' },
    { to: '/alerts', icon: <Bell size={18} />, label: 'Alerts' },
    { to: '/harvest', icon: <BarChart2 size={18} />, label: 'Harvest' },
    { to: '/map', icon: <Map size={18} />, label: 'Map' },
    { to: '/agent', icon: <MessageSquare size={18} />, label: 'AI Agent' },
    { to: '/settings', icon: <Settings size={18} />, label: 'Settings' },
]

export default function Sidebar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => { logout(); navigate('/login') }

    return (
        <aside className="sidebar">
            {/* Logo */}
            <div className="sidebar-logo-section">
                <div className="sidebar-logo-wrapper">
                    <div className="sidebar-logo-icon">
                        <Leaf size={20} color="#fff" />
                    </div>
                    <div className="sidebar-logo-text">
                        <div className="sidebar-logo-title">OleaCare</div>
                        <div className="sidebar-logo-subtitle">Smart Olive Platform</div>
                    </div>
                </div>
            </div>

            {/* Nav Links */}
            <nav className="sidebar-nav">
                {links.map(({ to, icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) => `sidebar-nav-link ${isActive ? 'active' : ''}`}
                    >
                        {icon}
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* User footer */}
            <div className="sidebar-user-section">
                <div className="sidebar-user-info">
                    <div className="sidebar-user-avatar">
                        {user?.first_name?.[0] || 'U'}
                    </div>
                    <div className="sidebar-user-details">
                        <div className="sidebar-user-name">
                            {user?.first_name} {user?.last_name}
                        </div>
                        <div className="sidebar-user-role">{user?.role || 'farmer'}</div>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="btn btn-ghost sidebar-logout-btn"
                >
                    <LogOut size={14} /> Logout
                </button>
            </div>
        </aside>
    )
}
