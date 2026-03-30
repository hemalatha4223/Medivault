import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHome, FiFileText, FiUsers, FiUpload,
  FiLogOut, FiActivity, FiShield, FiList
} from 'react-icons/fi';
import { MdLocalHospital } from 'react-icons/md';

const navConfig = {
  patient: [
    { to: '/patient/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/patient/records', icon: <FiFileText />, label: 'My Records' },
    { to: '/patient/access', icon: <FiShield />, label: 'Manage Access' },
  ],
  doctor: [
    { to: '/doctor/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/doctor/patients', icon: <FiUsers />, label: 'My Patients' },
    { to: '/doctor/diagnostics', icon: <FiActivity />, label: 'Diagnostic Requests' },
  ],
  diagnostic: [
    { to: '/diagnostic/dashboard', icon: <FiHome />, label: 'Dashboard' },
    { to: '/diagnostic/requests', icon: <FiList />, label: 'My Requests' },
    { to: '/diagnostic/unassigned', icon: <FiActivity />, label: 'Unassigned Tasks' },
  ],
};

const roleColors = {
  patient: 'var(--accent-green)',
  doctor:  'var(--accent-blue)',
  diagnostic: 'var(--accent-purple)',
};

const roleLabels = {
  patient: 'Patient',
  doctor: 'Doctor',
  diagnostic: 'Diagnostic',
};

const Sidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = navConfig[user?.role] || [];
  const accentColor = roleColors[user?.role] || 'var(--accent-blue)';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon" style={{ background: accentColor }}>
          <MdLocalHospital size={22} color="#fff" />
        </div>
        <div>
          <div className="sidebar-logo-title">MediVault</div>
          <div className="sidebar-logo-sub">Hospital System</div>
        </div>
      </div>

      {/* User info */}
      <div className="sidebar-user">
        <div className="sidebar-avatar" style={{ background: accentColor }}>
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="sidebar-user-info">
          <div className="sidebar-user-name">{user?.name}</div>
          <div className="sidebar-user-role" style={{ color: accentColor }}>
            {roleLabels[user?.role]}
          </div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="sidebar-nav">
        <div className="sidebar-nav-label">NAVIGATION</div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            style={({ isActive }) => isActive ? { borderColor: accentColor, color: accentColor } : {}}
          >
            <span className="sidebar-link-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <button className="sidebar-logout" onClick={handleLogout}>
        <FiLogOut size={16} />
        Sign Out
      </button>
    </aside>
  );
};

export default Sidebar;
