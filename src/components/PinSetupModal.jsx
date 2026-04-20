import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { MdLock, MdClose } from 'react-icons/md';
import { toast } from 'react-toastify';

export default function PinSetupModal({ isOpen, onClose, mode, currentPin, onConfirm }) {
  const [pin, setPin] = useState('');
  const [step, setStep] = useState(1);

  React.useEffect(() => {
    if (isOpen) {
      setPin('');
      setStep(1);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin.length !== 4) return toast.error("PIN must be 4 digits.");
    
    if (mode === 'disable') {
      if (pin === currentPin) {
        onConfirm(pin);
        setPin('');
        onClose();
      } else {
        toast.error("Incorrect PIN.");
        setPin('');
      }
    } else if (mode === 'change') {
      if (step === 1) {
        if (pin === currentPin) {
          setStep(2);
          setPin('');
        } else {
          toast.error("Incorrect current PIN.");
          setPin('');
        }
      } else {
        onConfirm(pin);
        setPin('');
        onClose();
      }
    } else {
      onConfirm(pin);
      setPin('');
      onClose();
    }
  };

  if (!isOpen) return null;

  let title = 'Setup App Lock';
  let subtitle = 'Enter a new 4-digit PIN to heavily secure your app.';
  let buttonText = 'Save PIN';
  
  if (mode === 'disable') {
    title = 'Disable App Lock';
    subtitle = 'Enter your current 4-digit PIN to disable security.';
    buttonText = 'Unlock & Disable';
  } else if (mode === 'change') {
    title = step === 1 ? 'Verify Current PIN' : 'Enter New PIN';
    subtitle = step === 1 ? 'Please verify your existing PIN first.' : 'Enter your new 4-digit security PIN.';
    buttonText = step === 1 ? 'Verify Protocol' : 'Save New PIN';
  }

  return (
    <div className="modal-overlay">
      <Motion.div 
        initial={{ y: 50, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        exit={{ y: 50, opacity: 0 }}
        className="glass-card" 
        style={{ width: '90%', maxWidth: '400px', position: 'relative', padding: '2.5rem' }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <MdClose size={24} />
        </button>

        <div className="text-center mb-6">
          <div style={{ width: '56px', height: '56px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', color: 'white', boxShadow: '0 10px 15px -3px rgba(79, 70, 229, 0.4)' }}>
            <MdLock size={28} />
          </div>
          <h2 className="title-lg mb-2">{title}</h2>
          <p className="text-sm text-muted">
            {subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input 
            type="password" 
            maxLength={4}
            value={pin}
            onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
            placeholder="••••"
            style={{ fontSize: '2.5rem', letterSpacing: '1rem', textAlign: 'center', width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--bg-color)', color: 'var(--text-main)', marginBottom: '1.5rem', outline: 'none' }}
            autoFocus
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1.05rem', fontWeight: 600 }} disabled={pin.length !== 4}>
            {buttonText}
          </button>
        </form>
      </Motion.div>
    </div>
  );
}
