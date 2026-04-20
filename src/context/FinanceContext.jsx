import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { FinanceContext } from './FinanceContextData';

export const FinanceProvider = ({ children }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem('goals');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('settings');
      const parsed = saved ? JSON.parse(saved) : {
        currency: 'INR', numberFormat: 'indian', timezone: 'IST',
        theme: 'light', accentColor: '#4f46e5', compactMode: false, fontSize: 'medium',
        alertBudgetExceeded: true, alertDailyReminder: false, alertWeeklySummary: true, alertSubscription: true,
        appLock: false, appPin: '', hideBalances: false, sessionTimeout: 10
      };
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {
        currency: 'INR', numberFormat: 'indian', timezone: 'IST',
        theme: 'light', accentColor: '#4f46e5', compactMode: false, fontSize: 'medium',
        alertBudgetExceeded: true, alertDailyReminder: false, alertWeeklySummary: true, alertSubscription: true,
        appLock: false, appPin: '', hideBalances: false, sessionTimeout: 10
      };
    } catch {
      return {
        currency: 'INR', numberFormat: 'indian', timezone: 'IST',
        theme: 'light', accentColor: '#4f46e5', compactMode: false, fontSize: 'medium',
        alertBudgetExceeded: true, alertDailyReminder: false, alertWeeklySummary: true, alertSubscription: true,
        appLock: false, appPin: '', hideBalances: false, sessionTimeout: 10
      };
    }
  });
  
  const [isLocked, setIsLocked] = useState(() => {
    try {
      const st = localStorage.getItem('settings');
      if (st) {
        const parsed = JSON.parse(st);
        if (parsed.appLock && !sessionStorage.getItem('appLocked_session')) return true;
      }
      return false;
    } catch {
      return false;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('user');
      const parsed = saved ? JSON.parse(saved) : { name: 'John Doe', email: 'john@example.com', avatar: 'https://ui-avatars.com/api/?name=John+Doe' };
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : { name: 'John Doe', email: 'john@example.com', avatar: 'https://ui-avatars.com/api/?name=John+Doe' };
    } catch {
      return { name: 'John Doe', email: 'john@example.com', avatar: 'https://ui-avatars.com/api/?name=John+Doe' };
    }
  });
  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem('transactions');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  
  const [budget, setBudget] = useState(() => {
    try {
      const saved = localStorage.getItem('budget');
      const parsed = saved ? JSON.parse(saved) : { monthlyBudget: 50000 };
      return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : { monthlyBudget: 50000 };
    } catch {
      return { monthlyBudget: 50000 };
    }
  });

  useEffect(() => {
    // Auto-process recurring transactions based on frequency
    let changed = false;
    const now = new Date();
    const newClones = [];
    
    const updatedTransactions = transactions.map(t => {
      const isSubscription = t.category === 'Subscriptions';
      const isRecurring = t.recurring || isSubscription;
      
      if (isRecurring && !t.recurringProcessed) {
        const transDate = new Date(t.date);
        const diffDays = (now.getTime() - transDate.getTime()) / (1000 * 3600 * 24);
        
        const freq = t.recurringFrequency || 'monthly';
        let threshold = 30; // default monthly
        let daysToAdd = 30;
        
        if (freq === 'daily') { threshold = 1; daysToAdd = 1; }
        else if (freq === 'weekly') { threshold = 7; daysToAdd = 7; }
        else if (freq === 'monthly') { threshold = 30; daysToAdd = 30; }
        else if (freq === 'yearly') { threshold = 365; daysToAdd = 365; }

        if (diffDays >= threshold) {
          changed = true;
          const nextDate = new Date(transDate);
          nextDate.setDate(nextDate.getDate() + daysToAdd);
          
          newClones.push({
            ...t,
            id: uuidv4(),
            date: nextDate.toISOString().split('T')[0],
            recurringProcessed: false,
            recurring: true
          });
          
          return { ...t, recurringProcessed: true };
        }
      }
      return t;
    });

    if (changed) {
      const autoAddTimer = window.setTimeout(() => setTransactions([...newClones, ...updatedTransactions]), 0);
      window.setTimeout(() => toast.info(`${newClones.length} recurring transaction(s) automatically added!`), 1000);
      return () => window.clearTimeout(autoAddTimer);
    }
  }, [transactions]); // Run once on app mount

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('budget', JSON.stringify(budget));
  }, [budget]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
    document.documentElement.setAttribute('data-theme', settings.theme);
    document.documentElement.style.setProperty('--primary', settings.accentColor);
    if (settings.compactMode) document.body.classList.add('compact-mode');
    else document.body.classList.remove('compact-mode');

    let fs = '16px';
    if (settings.fontSize === 'small') fs = '14px';
    if (settings.fontSize === 'large') fs = '18px';
    document.documentElement.style.setProperty('--body-font-size', fs);
  }, [settings]);

  useEffect(() => {
    if (!settings.appLock) return;
    
    let timeoutId;
    const resetTimer = () => {
      clearTimeout(timeoutId);
      if (!isLocked) {
        timeoutId = setTimeout(() => {
          setIsLocked(true);
          sessionStorage.removeItem('appLocked_session');
        }, (settings.sessionTimeout || 10) * 60 * 1000);
      }
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(e => document.addEventListener(e, resetTimer));
    resetTimer();

    return () => {
      clearTimeout(timeoutId);
      events.forEach(e => document.removeEventListener(e, resetTimer));
    };
  }, [settings.appLock, settings.sessionTimeout, isLocked]);

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  const updateSettings = (updates) => setSettings(prev => ({ ...prev, ...updates }));
  const updateUser = (updates) => setUser(prev => ({ ...prev, ...updates }));
  const addGoal = (goal) => setGoals(prev => [{ ...goal, id: uuidv4() }, ...prev]);
  const updateGoal = (id, data) => setGoals(prev => prev.map(g => g.id === id ? { ...g, ...data } : g));
  const deleteGoal = (id) => setGoals(prev => prev.filter(g => g.id !== id));

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: uuidv4(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (id, updatedData) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updatedData } : t));
  };

  const updateBudget = (newBudget) => {
    setBudget({ monthlyBudget: newBudget });
  };

  const value = {
    transactions,
    budget,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    updateBudget,
    isAddModalOpen,
    setIsAddModalOpen,
    editingTransaction,
    setEditingTransaction,
    goals,
    addGoal,
    updateGoal,
    deleteGoal,
    settings,
    updateSettings,
    user,
    updateUser,
    isLocked,
    setIsLocked
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};
