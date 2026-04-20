import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency } from '../utils/currencyFormatter';
import { MdStopCircle } from 'react-icons/md';
import { toast } from 'react-toastify';

const Recurring = () => {
  const { transactions, updateTransaction } = useTransactions();
  
  const activeRecurring = transactions.filter(t => t.recurring || t.category === 'Subscriptions').reduce((acc, curr) => {
    // Collect unique recurring streams based on title, so we don't show the cloned histories
    if (!acc.some(a => a.title === curr.title && a.amount === curr.amount)) {
       acc.push(curr);
    }
    return acc;
  }, []);

  const stopRecurring = (id) => {
    updateTransaction(id, { recurring: false, category: 'Other' });
    toast.success('Successfully stopped recurring nature of this transaction.');
  };

  const getNextDate = (t) => {
    const d = new Date(t.date);
    const freq = t.recurringFrequency || 'monthly';
    if(freq === 'daily') d.setDate(d.getDate() + 1);
    else if(freq === 'weekly') d.setDate(d.getDate() + 7);
    else if(freq === 'yearly') d.setFullYear(d.getFullYear() + 1);
    else d.setMonth(d.getMonth() + 1);
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div>
      <h2 className="title-xl mb-6">Recurring Transactions</h2>
      <p className="mb-6 text-sm">Manage your monthly auto-added salary, rent tracking, and active subscriptions.</p>
      
      {activeRecurring.length === 0 ? (
        <div className="glass-card text-center" style={{ padding: '3rem' }}>
          <p className="title-md">No recurring transactions found.</p>
          <p className="text-sm">Mark a transaction as recurring when adding an expense or income to track it here.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {activeRecurring.map(t => (
            <div key={t.id} className="glass-card flex-between" style={{ alignItems: 'flex-start' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                 <h3 className="title-md">{t.title}</h3>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                   <span className="text-sm" style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                     Next: {getNextDate(t)}
                   </span>
                   <span className={t.type === 'income' ? 'badge badge-income' : 'badge badge-expense'} style={{ padding: '0.15rem 0.6rem' }}>
                     {t.category}
                   </span>
                 </div>
               </div>
               
               <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '1rem' }}>
                 <p className="title-md" style={{ color: t.type === 'income' ? 'var(--success)' : 'var(--danger)', fontWeight: 'bold', textTransform: 'capitalize', textAlign: 'right' }}>
                   {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)} / {t.recurringFrequency || 'monthly'}
                 </p>
                 <button 
                   className="btn" 
                   onClick={() => stopRecurring(t.id)} 
                   title="Stop Auto-Renew" 
                   style={{ background: 'var(--danger)', color: 'white', border: 'none', boxShadow: '0 4px 6px rgba(239, 68, 68, 0.2)', transition: 'all 0.2s ease', alignSelf: 'flex-end' }}
                   onMouseOver={(e) => { e.currentTarget.style.background = '#dc2626'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                   onMouseOut={(e) => { e.currentTarget.style.background = 'var(--danger)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                 >
                   <MdStopCircle size={20} /> Stop
                 </button>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Recurring;
