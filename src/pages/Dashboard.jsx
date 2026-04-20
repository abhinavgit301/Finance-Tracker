import React, { useState, useContext } from 'react';
import { FinanceContext } from '../context/FinanceContextData';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import { useTransactions } from '../hooks/useTransactions';
import { useBudget } from '../hooks/useBudget';
import { formatCurrency } from '../utils/currencyFormatter';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  console.log('Dashboard rendering');
  const { transactions, setIsAddModalOpen, setEditingTransaction } = useTransactions();
  const { settings } = useContext(FinanceContext);
  const [isRevealed, setIsRevealed] = useState(!settings?.hideBalances);
  const { monthlyBudget, remainingBudget, percentageUsed } = useBudget();
  
  const displayAmount = (amt) => isRevealed ? formatCurrency(amt) : '********';
  
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);
    
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + Number(curr.amount), 0);
    
  const netBalance = totalIncome - totalExpenses;
  
  const expenseByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
      return acc;
    }, {});
    
  const topCategory = Object.entries(expenseByCategory).sort((a,b) => b[1] - a[1])[0];

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  console.log('Dashboard calculating', { transactions: transactions.length, netBalance, totalIncome, totalExpenses });

  return (
    <div>
      <div className="flex-between mb-6">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h2 className="title-xl">Dashboard Overview</h2>
          <button 
            className="btn btn-outline" 
            onClick={() => setIsRevealed(!isRevealed)} 
            style={{ padding: '0.4rem', border: '1px solid var(--border)', borderRadius: '50%', display: 'flex' }}
            title={isRevealed ? "Hide Balances" : "Show Balances"}
          >
            {isRevealed ? <MdVisibilityOff size={20} className="text-muted" /> : <MdVisibility size={20} className="text-muted" />}
          </button>
        </div>
        <button onClick={() => { setEditingTransaction(null); setIsAddModalOpen(true); }} className="btn btn-primary">+ Add Transaction</button>
      </div>
      
      <div className="grid-2 mb-6" style={{ gap: '1.5rem' }}>
        <div className="glass-card" style={{ borderTop: '4px solid var(--primary)' }}>
          <div className="flex-between">
            <div>
              <p className="text-sm">Net Balance</p>
              <h3 className="title-lg">{displayAmount(netBalance)}</h3>
            </div>
            <div className="text-right">
              <p className="text-sm">Monthly Budget</p>
              <h3 className="title-md text-primary">{displayAmount(monthlyBudget)}</h3>
            </div>
          </div>
          <div style={{ marginTop: '1.25rem' }}>
             <div className="flex-between mb-2">
               <span className="text-sm" style={{ fontWeight: 600 }}>{percentageUsed.toFixed(1)}% Used</span>
               <span className="text-sm" style={{ fontWeight: 600, color: remainingBudget < 0 ? 'var(--danger)' : 'var(--success)' }}>{remainingBudget < 0 ? 'Over Budget' : 'Remaining'}</span>
             </div>
             <div style={{ width: '100%', height: '8px', background: 'var(--border)', borderRadius: '4px', overflow: 'hidden' }}>
               <div style={{ height: '100%', width: `${Math.min(percentageUsed, 100)}%`, background: percentageUsed > 85 ? 'var(--danger)' : 'var(--primary)', transition: 'width 1s' }} />
             </div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          <div className="glass-card" style={{ borderTop: '4px solid var(--success)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p className="text-sm">Total Income</p>
            <h3 className="title-lg text-success">{displayAmount(totalIncome)}</h3>
          </div>
          <div className="glass-card" style={{ borderTop: '4px solid var(--danger)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p className="text-sm">Total Expenses</p>
            <h3 className="title-lg text-danger">{displayAmount(totalExpenses)}</h3>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass-card">
           <h3 className="title-md mb-4">Top Spending Category</h3>
           {topCategory ? (
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(239, 68, 68, 0.05)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
               <span style={{ fontSize: '1.25rem', fontWeight: '500' }}>{topCategory[0]}</span>
               <span className="title-lg text-danger">{displayAmount(topCategory[1])}</span>
             </div>
           ) : (
             <p className="text-sm">No expenses recorded yet.</p>
           )}
           <div style={{ marginTop: '2rem' }}>
             <Link to="/analytics" className="btn btn-outline" style={{ width: '100%', textDecoration: 'none' }}>View Full Analytics</Link>
           </div>
        </div>
        
        <div className="glass-card">
           <div className="flex-between mb-4">
             <h3 className="title-md">Recent Transactions</h3>
             <Link to="/transactions" className="text-sm text-primary" style={{ textDecoration: 'none', fontWeight: '500' }}>View All</Link>
           </div>
           {recentTransactions.length > 0 ? (
             <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
               {recentTransactions.map(t => (
                 <div key={t.id} className="flex-between" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                   <div>
                     <p style={{ fontWeight: '500', color: 'var(--text-main)', marginBottom: '0.1rem' }}>{t.title}</p>
                     <p className="text-sm">{new Date(t.date).toLocaleDateString()} • {t.category}</p>
                   </div>
                   <span style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--text-main)', fontWeight: '600' }}>
                     {t.type === 'income' ? '+' : '-'}{isRevealed ? formatCurrency(t.amount) : '********'}
                   </span>
                 </div>
               ))}
             </div>
           ) : (
             <p className="text-sm text-center mt-4">No transactions found.</p>
           )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
