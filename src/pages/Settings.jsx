import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../hooks/useSettings';
import { useAuth } from '../hooks/useAuth';
import { MdPerson, MdLanguage, MdPalette, MdNotifications, MdSecurity } from 'react-icons/md';
import { toast } from 'react-toastify';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import PinSetupModal from '../components/PinSetupModal';

const Toggle = ({ checked, onChange, label, description }) => (
  <div className="flex-between" style={{ padding: '1.25rem 0', borderBottom: '1px solid var(--border)' }}>
    <div>
      <p style={{ fontWeight: 600, color: 'var(--text-main)' }}>{label}</p>
      {description && <p className="text-sm" style={{ color: 'var(--text-muted)', marginTop: '0.35rem' }}>{description}</p>}
    </div>
    <div 
      onClick={() => onChange(!checked)}
      style={{
        width: '50px', height: '28px', borderRadius: '14px',
        background: checked ? 'var(--primary)' : 'rgba(0,0,0,0.15)',
        display: 'flex', alignItems: 'center', padding: '3px',
        cursor: 'pointer', transition: 'background 0.3s ease',
        flexShrink: 0
      }}
    >
      <Motion.div 
        layout 
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        style={{ width: '22px', height: '22px', borderRadius: '11px', background: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}
        animate={{ x: checked ? 22 : 0 }}
      />
    </div>
  </div>
);

const Settings = () => {
  const { settings, updateSettings } = useSettings();
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('account');
  const [pinModalConfig, setPinModalConfig] = useState({ isOpen: false, mode: 'set' });

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully!');
      navigate('/');
    } catch {
      toast.error('Log out failed.');
    }
  };
  const clearData = () => {
    if(window.confirm('Are you sure you want to completely delete all account data and transactions? THIS CANNOT BE UNDONE.')) {
      localStorage.clear();
      window.location.reload();
    }
  }

  const renderTabContent = () => {
    switch(activeTab) {
      case 'account':
        return (
          <Motion.div key="account" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 className="title-md mb-6">Profile Settings</h3>
            
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <img src={currentUser?.photoURL || `https://ui-avatars.com/api/?name=${currentUser?.displayName || 'User'}`} alt="Profile" style={{ width: '110px', height: '110px', borderRadius: '50%', border: '4px solid white', boxShadow: 'var(--shadow)' }} />
                <div style={{ position: 'absolute', bottom: 5, right: 5, background: 'var(--primary)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', border: '2px solid white', boxShadow: 'var(--shadow)' }}>+</div>
              </div>
              <div style={{ flex: 1, minWidth: '250px' }}>
                <div className="input-group mb-5">
                  <label className="input-label" style={{ fontWeight: 600 }}>Full Name</label>
                  <input className="input-field" value={currentUser?.displayName || ''} readOnly placeholder="Your Name" style={{ padding: '0.85rem 1rem', background: 'var(--bg-color)', cursor: 'not-allowed' }} title="Synced from Auth Provider" />
                </div>
                <div className="input-group">
                  <label className="input-label" style={{ fontWeight: 600 }}>Email Address</label>
                  <input className="input-field" type="email" value={currentUser?.email || ''} readOnly placeholder="Email" style={{ padding: '0.85rem 1rem', background: 'var(--bg-color)', cursor: 'not-allowed' }} title="Synced from Auth Provider" />
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
              <button className="btn btn-outline" style={{ marginLeft: 'auto', border: 'none', color: 'var(--danger)' }} onClick={handleLogout}>Log Out Securely</button>
            </div>
          </Motion.div>
        );
      case 'preferences':
        return (
          <Motion.div key="preferences" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 className="title-md mb-6">Currency & Localization</h3>
            
            <div className="grid-2" style={{ gap: '2.5rem' }}>
              <div className="input-group">
                <label className="input-label" style={{ fontWeight: 600 }}>Primary Currency</label>
                <select className="input-field" value={settings.currency} onChange={e => updateSettings({currency: e.target.value})} style={{ padding: '0.85rem 1rem' }}>
                  <option value="INR">₹ (INR) - Indian Rupee</option>
                  <option value="USD">$ (USD) - US Dollar</option>
                  <option value="EUR">€ (EUR) - Euro</option>
                  <option value="GBP">£ (GBP) - British Pound</option>
                </select>
                <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>This currency is used across your entire dashboard and reports.</p>
              </div>
              <div className="input-group">
                <label className="input-label" style={{ fontWeight: 600 }}>Number Format</label>
                <select className="input-field" value={settings.numberFormat} onChange={e => updateSettings({numberFormat: e.target.value})} style={{ padding: '0.85rem 1rem' }}>
                  <option value="indian">Indian System (1,00,000.00)</option>
                  <option value="international">International System (100,000.00)</option>
                </select>
                <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>Defines how commas are placed in large financial numbers.</p>
              </div>
              <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                <label className="input-label" style={{ fontWeight: 600 }}>Timezone</label>
                <select className="input-field" value={settings.timezone} onChange={e => updateSettings({timezone: e.target.value})} style={{ padding: '0.85rem 1rem', maxWidth: '350px' }}>
                  <option value="IST">Indian Standard Time (IST)</option>
                  <option value="UTC">Coordinated Universal Time (UTC)</option>
                  <option value="EST">Eastern Standard Time (EST)</option>
                </select>
              </div>
            </div>
          </Motion.div>
        );
      case 'appearance':
        return (
          <Motion.div key="appearance" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 className="title-md mb-6">Appearance & UI</h3>
            
            <div className="grid-2" style={{ gap: '2.5rem', marginBottom: '2.5rem' }}>
              <div className="input-group">
                <label className="input-label" style={{ fontWeight: 600 }}>Theme Mode</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                   <button className={`btn ${settings.theme === 'light' ? 'btn-primary' : 'btn-outline'}`} onClick={() => updateSettings({theme: 'light'})} style={{ flex: 1, padding: '0.85rem' }}>Light</button>
                   <button className={`btn ${settings.theme === 'dark' ? 'btn-primary' : 'btn-outline'}`} onClick={() => updateSettings({theme: 'dark'})} style={{ flex: 1, padding: '0.85rem' }}>Dark</button>
                </div>
              </div>
              <div className="input-group">
                <label className="input-label" style={{ fontWeight: 600 }}>Font Size</label>
                <select className="input-field" value={settings.fontSize} onChange={e => updateSettings({fontSize: e.target.value})} style={{ padding: '0.85rem 1rem' }}>
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>
            </div>
            
            <div className="input-group mb-6">
               <label className="input-label" style={{ fontWeight: 600 }}>Accent Color</label>
               <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'center', marginTop: '0.5rem' }}>
                 {['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#8b5cf6'].map(color => (
                   <div 
                     key={color} 
                     onClick={() => updateSettings({accentColor: color})}
                     style={{ 
                       width: '44px', height: '44px', borderRadius: '50%', background: color, cursor: 'pointer',
                       border: settings.accentColor === color ? '4px solid white' : 'none',
                       boxShadow: settings.accentColor === color ? `0 0 0 3px ${color}` : '0 2px 5px rgba(0,0,0,0.1)',
                       transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                       transform: settings.accentColor === color ? 'scale(1.15)' : 'scale(1)'
                     }} 
                   />
                 ))}
               </div>
            </div>

            <Toggle 
              label="Compact Mode" 
              description="Reduces padding and sizes to fit more data on screen."
              checked={settings.compactMode} 
              onChange={v => updateSettings({compactMode: v})} 
            />
          </Motion.div>
        );
      case 'notifications':
        return (
          <Motion.div key="notifications" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 className="title-md mb-2">Alerts & Reminders</h3>
            <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Stay on top of your finances with proactive, helpful notifications.</p>
            
            <div className="flex-column">
              <Toggle label="Budget Exceeded Alerts" description="Get notified instantly when you cross 90% of your monthly limits." checked={settings.alertBudgetExceeded} onChange={v => updateSettings({alertBudgetExceeded: v})} />
              <Toggle label="Daily Spending Reminder" description="A quiet nudge every evening to log your day's expenses." checked={settings.alertDailyReminder} onChange={v => updateSettings({alertDailyReminder: v})} />
              <Toggle label="Weekly Summary" description="Receive a beautiful email digest of your weekly financial progress." checked={settings.alertWeeklySummary} onChange={v => updateSettings({alertWeeklySummary: v})} />
              <Toggle label="Subscription Renewals" description="Alert 3 days before any of your recurring subscriptions are charged." checked={settings.alertSubscription} onChange={v => updateSettings({alertSubscription: v})} />
            </div>
          </Motion.div>
        );
      case 'privacy':
        return (
          <Motion.div key="privacy" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }} transition={{ duration: 0.3 }} className="glass-card flex-column" style={{ padding: '2.5rem' }}>
            <div>
              <h3 className="title-md mb-2">Privacy & Security</h3>
              <p className="text-sm mb-6" style={{ color: 'var(--text-muted)' }}>Ensure your sensitive financial data is strictly protected from prying eyes.</p>
              
              <div style={{ background: 'var(--card-bg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <div style={{ padding: '0 1.5rem' }}>
                  <Toggle 
                    label="Require PIN Lock" 
                    description="Lock the app when idle and require authentication to bounce back." 
                    checked={settings.appLock} 
                    onChange={(v) => {
                      if (v) setPinModalConfig({ isOpen: true, mode: 'set' });
                      else setPinModalConfig({ isOpen: true, mode: 'disable' });
                    }} 
                  />
                </div>
                
                <AnimatePresence>
                  {settings.appLock && (
                    <Motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      style={{ background: 'rgba(0,0,0,0.03)', borderTop: '1px solid var(--border)', overflow: 'hidden' }}
                    >
                      <div className="flex-between" style={{ padding: '1.25rem 1.5rem' }}>
                        <div>
                          <p style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.95rem' }}>Change PIN Code</p>
                          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Update your current 4-digit access code.</p>
                        </div>
                        <button className="btn btn-outline" onClick={() => setPinModalConfig({ isOpen: true, mode: 'change' })}>
                          Change PIN
                        </button>
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Toggle label="Hide Dashboard Balances" description="Mask widget numbers on the Dashboard behind an eye toggle icon." checked={settings.hideBalances} onChange={v => updateSettings({hideBalances: v})} />
              
              <div className="input-group" style={{ marginTop: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                <label className="input-label" style={{ fontWeight: 600 }}>Auto-Lock Session Timeout</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <input type="range" min="1" max="60" value={settings.sessionTimeout || 10} onChange={e => updateSettings({sessionTimeout: Number(e.target.value)})} style={{ flex: 1 }} />
                  <span style={{ minWidth: '60px', fontWeight: 600 }}>{settings.sessionTimeout || 10} min</span>
                </div>
              </div>
            </div>
            
            <div style={{ paddingTop: '2rem' }}>
              <h4 className="title-md text-danger mb-2">Danger Zone</h4>
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>Permanently erase all your transactions, budgets, goals, and customized settings. This action is totally irreversible.</p>
              <button className="btn btn-primary" style={{ background: 'var(--danger)', border: 'none', padding: '0.85rem 1.5rem', fontWeight: 600, boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)' }} onClick={clearData}>Delete Account & Erase All Data</button>
            </div>
          </Motion.div>
        );
      default: return null;
    }
  };

  const tabs = [
    { id: 'account', label: 'Account & Auth', icon: <MdPerson size={22} /> },
    { id: 'preferences', label: 'Currency & Time', icon: <MdLanguage size={22} /> },
    { id: 'appearance', label: 'Appearance & UI', icon: <MdPalette size={22} /> },
    { id: 'notifications', label: 'Notifications', icon: <MdNotifications size={22} /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <MdSecurity size={22} /> }
  ];

  return (
    <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <h2 className="title-xl mb-6">Settings & Preferences</h2>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
         <div className="glass-card" style={{ flex: '1', minWidth: '260px', padding: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
               {tabs.map(tab => (
                 <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{ 
                       display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.15rem 1.35rem', 
                       border: 'none', background: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                       color: activeTab === tab.id ? 'white' : 'var(--text-main)',
                       borderRadius: 'var(--radius-md)', cursor: 'pointer', textAlign: 'left',
                       fontWeight: activeTab === tab.id ? '600' : '500',
                       fontSize: '1.05rem',
                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                       boxShadow: activeTab === tab.id ? '0 4px 15px rgba(79, 70, 229, 0.4)' : 'none'
                    }}
                    onMouseOver={(e) => { if(activeTab !== tab.id) e.currentTarget.style.background = 'rgba(79, 70, 229, 0.08)' }}
                    onMouseOut={(e) => { if(activeTab !== tab.id) e.currentTarget.style.background = 'transparent' }}
                 >
                    {tab.icon} {tab.label}
                 </button>
               ))}
            </div>
         </div>
         <div style={{ flex: '3', minWidth: '350px' }}>
            <AnimatePresence mode="wait">
               {renderTabContent()}
            </AnimatePresence>
         </div>
      </div>

      <AnimatePresence>
        {pinModalConfig.isOpen && (
          <PinSetupModal 
            isOpen={pinModalConfig.isOpen} 
            onClose={() => setPinModalConfig({ ...pinModalConfig, isOpen: false })} 
            mode={pinModalConfig.mode}
            currentPin={settings.appPin}
            onConfirm={(pin) => {
              if (pinModalConfig.mode === 'set' || pinModalConfig.mode === 'change') {
                updateSettings({ appLock: true, appPin: pin });
                toast.success("App Lock securely saved!");
              } else {
                updateSettings({ appLock: false, appPin: '' });
                toast.success("App Lock disabled.");
              }
            }}
          />
        )}
      </AnimatePresence>
    </Motion.div>
  );
};

export default Settings;
