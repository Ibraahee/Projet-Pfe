import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import styles from './Sidebar.module.css';

const NAV = [
  {
    label: 'Principal',
    items: [
      { to: '/dashboard',   icon: '⊞', text: 'Dashboard' },
      { to: '/ventes',      icon: '📈', text: 'Ventes' },
      { to: '/clients',     icon: '👥', text: 'Clients' },
      { to: '/produits',    icon: '📦', text: 'Produits' },
    ],
  },
  {
    label: 'Analytique',
    items: [
      { to: '/rapports',    icon: '📊', text: 'Rapports BI' },
      { to: '/predictions', icon: '🤖', text: 'Prédictions ML' },
    ],
  },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}
      <div className={styles.logo}>
        <span className={styles.logoIcon}>📊</span>
        <div>
          <div className={styles.logoText}>SalesBI</div>
          <div className={styles.logoSub}>Tableau de bord décisionnel</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.nav}>
        {NAV.map(group => (
          <div key={group.label}>
            <div className={styles.navLabel}>{group.label}</div>
            {group.items.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {item.text}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User footer */}
      <div className={styles.footer}>
        <div className={styles.userInfo}>
          <div className={styles.avatar}>
            {user?.name?.slice(0, 2).toUpperCase() || 'HS'}
          </div>
          <div className={styles.userText}>
            <div className={styles.userName}>{user?.name || 'Hafsa Salim'}</div>
            <div className={styles.userRole}>{user?.role || 'Frontend Dev'}</div>
          </div>
        </div>
        <button className={styles.logoutBtn} onClick={handleLogout} title="Déconnexion">
          ⎋
        </button>
      </div>
    </aside>
  );
}
