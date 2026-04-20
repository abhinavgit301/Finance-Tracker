import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { FinanceContext } from '../context/FinanceContextData';
import { useAuth } from '../hooks/useAuth';
import { MdLock } from 'react-icons/md';
import { toast } from 'react-toastify';
import { motion as Motion } from 'framer-motion';

export default function PinLock() {
  const { settings, setIsLocked } = useContext(FinanceContext);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [pin, setPin] = useState('');

  const handleForgotPin = async () => {
    if (window.confirm("If you forgot your PIN, we will securely log you out. You must sign back in using Firebase Auth to reset it. Continue?")) {
      try {
        await logout();
        navigate('/');
        
        const rawSettings = localStorage.getItem('settings');
        let st = {};
        try {
          st = rawSettings ? JSON.parse(rawSettings) : {};
          if (typeof st !== 'object' || Array.isArray(st)) st = {};
        } catch {
          st = {};
        }
        st.appLock = false;
        st.appPin = '';
        localStorage.setItem('settings', JSON.stringify(st));
        
        setIsLocked(false);
        sessionStorage.removeItem('appLocked_session');
      } catch {
        toast.error("Failed to securely log out.");
      }
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === settings.appPin) {
      setIsLocked(false);
      sessionStorage.setItem('appLocked_session', 'true');
    } else {
      toast.error("Incorrect PIN");
      setPin('');
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 99999, background: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <Motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card text-center" style={{ padding: '3rem', maxWidth: '400px', width: '90%', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
        <div style={{ width: '64px', height: '64px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'white', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.4)' }}>
          <MdLock size={32} />
        </div>
        <h2 className="title-xl mb-2">App Locked</h2>
        <p className="text-sm text-muted mb-6">Enter your 4-digit PIN to securely access your data.</p>
        
        <form onSubmit={handleUnlock}>
          <input 
            type="password" 
            maxLength={4} 
            value={pin} 
            onChange={e => setPin(e.target.value.replace(/\D/g, ''))} 
            placeholder="••••" 
            style={{ fontSize: '2.5rem', letterSpacing: '0.75rem', textAlign: 'center', width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--card-bg)', color: 'var(--text-main)', marginBottom: '1.5rem', outline: 'none' }} 
            autoFocus
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 600 }} disabled={pin.length !== 4}>Unlock Securely</button>
        </form>

        <button 
          onClick={handleForgotPin}
          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '1.5rem', cursor: 'pointer', textDecoration: 'underline' }}
        >
          Forgot PIN?
        </button>
      </Motion.div>
    </div>
  );
}

