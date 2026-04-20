import React, { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import { toast } from 'react-toastify';

const Budget = () => {
  const { monthlyBudget, totalExpenses, remainingBudget, percentageUsed, updateBudget } = useBudget();
  const [newBudget, setNewBudget] = useState(monthlyBudget);

  const handleUpdate = (e) => {
    e.preventDefault();
    if (newBudget <= 0) {
      toast.error('Budget must be greater than zero');
      return;
    }
    updateBudget(Number(newBudget));
    toast.success('Budget updated successfully!');
  };

  const getProgressColor = () => {
    if (percentageUsed < 50) return 'var(--success)';
    if (percentageUsed < 85) return '#f59e0b'; // warning orange
    return 'var(--danger)';
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="title-xl mb-6">Budget Tracking</h2>
      
      <div className="glass-card mb-6">
        <h3 className="title-md mb-4">Set Monthly Budget</h3>
        <form onSubmit={handleUpdate} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div className="input-group" style={{ flex: 1, minWidth: '200px', marginBottom: 0 }}>
            <label className="input-label">Budget Limit (₹)</label>
            <input 
               type="number" 
               className="input-field" 
               value={newBudget} 
               onChange={(e) => setNewBudget(e.target.value)} 
               min="1"
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Update</button>
        </form>
      </div>
      
      <div className="glass-card">
        <div className="mb-6 text-center">
           <p className="text-sm">Current Monthly Budget</p>
           <h3 className="title-xl text-primary" style={{ fontSize: '2.5rem' }}>{formatCurrency(monthlyBudget)}</h3>
        </div>
        
        <div className="mb-4">
          <div className="flex-between mb-3 text-sm">
            <span style={{ fontWeight: '500', color: 'var(--text-main)' }}>{formatCurrency(totalExpenses)} Spent</span>
            <span style={{ fontWeight: '600', color: remainingBudget < 0 ? 'var(--danger)' : 'var(--success)' }}>
              {remainingBudget < 0 ? 'Over budget by ' : 'Remaining: '}
              {formatCurrency(Math.abs(remainingBudget))}
            </span>
          </div>
          
          <div style={{ width: '100%', height: '20px', background: 'var(--border)', borderRadius: '99px', overflow: 'hidden' }}>
            <div 
              style={{ 
                 height: '100%', 
                 width: `${Math.min(percentageUsed, 100)}%`, 
                 background: getProgressColor(),
                 transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
              }} 
            />
          </div>
          <p className="text-sm text-right mt-2" style={{ fontWeight: '600', color: getProgressColor() }}>
            {percentageUsed.toFixed(1)}% Used
          </p>
        </div>
      </div>
      
      {percentageUsed >= 100 && (
        <div className="glass-card mt-6" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <p className="text-danger" style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ⚠️ You have exceeded your monthly budget. Consider reviewing your top spending categories.
          </p>
        </div>
      )}
    </div>
  );
};

export default Budget;
