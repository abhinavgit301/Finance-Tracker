import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  MdDashboard, 
  MdList, 
  MdAddCircle, 
  MdPieChart, 
  MdAccountBalanceWallet,
  MdRepeat,
  MdFlag,
  MdFileDownload,
  MdSettings,
  MdMenu,
  MdClose
} from 'react-icons/md';
import { motion as Motion } from 'framer-motion';
import { FinanceContext } from '../context/FinanceContextData';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <MdDashboard size={24} /> },
  { path: '/transactions', label: 'Transactions', icon: <MdList size={24} /> },
  { path: '/budget', label: 'Budget', icon: <MdAccountBalanceWallet size={24} /> },
  { path: '/recurring', label: 'Recurring', icon: <MdRepeat size={24} /> },
  { path: '/goals', label: 'Savings Goals', icon: <MdFlag size={24} /> },
  { path: '/analytics', label: 'Analytics', icon: <MdPieChart size={24} /> },
  { path: '/reports', label: 'Export & Reports', icon: <MdFileDownload size={24} /> }
];

const Layout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsMobileMenuOpen(false), 0);
    return () => window.clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <div className="app-container">
      {/* Mobile Top App Bar */}
      <div className="mobile-header">
        <h1 className="title-md text-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <MdAccountBalanceWallet size={24} />
          <span>Finance<span style={{ color: 'var(--text-main)'}}>Sync</span></span>
        </h1>
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', padding: '0.25rem', display: 'flex' }}
        >
          <MdMenu size={28} />
        </button>
      </div>

      {/* Sidebar Backdrop Override */}
      <div 
        className={`sidebar-overlay ${isMobileMenuOpen ? 'mobile-open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <nav className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="flex-between" style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
          <h1 className="title-md text-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
            <MdAccountBalanceWallet size={24} />
            <span>Finance<span style={{ color: 'var(--text-main)'}}>Sync</span></span>
          </h1>
          <button 
            className="mobile-only"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}
          >
            <MdClose size={24} />
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, overflowX: 'auto' }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1.5rem',
                textDecoration: 'none',
                color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                background: isActive ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
                borderRight: isActive ? '3px solid var(--primary)' : '3px solid transparent',
                fontWeight: isActive ? '600' : '500',
                transition: 'var(--transition)',
                whiteSpace: 'nowrap'
              })}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </div>
        
        <div style={{ marginTop: 'auto', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
          <NavLink
            to="/settings"
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1.5rem',
              textDecoration: 'none', color: isActive ? 'var(--primary)' : 'var(--text-muted)',
              background: isActive ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
              borderRight: isActive ? '3px solid var(--primary)' : '3px solid transparent',
              fontWeight: isActive ? '600' : '500', transition: 'var(--transition)'
            })}
          >
            <MdSettings size={24} />
            <span className="nav-label">Settings</span>
          </NavLink>
        </div>
      </nav>

      <main className="main-content">
        <Motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.4 }}
           style={{ height: '100%' }}
        >
          {children}
        </Motion.div>
      </main>
    </div>
  );
};

export default Layout;
