import React, { useState } from 'react';
import { useGoals } from '../hooks/useGoals';
import { formatCurrency } from '../utils/currencyFormatter';

const GoalItem = ({ goal: g, deleteGoal, addFunds }) => {
  const [customAmount, setCustomAmount] = useState('');
  const progress = Math.min((g.savedAmount / g.targetAmount) * 100, 100);

  const handleCustomAdd = (e) => {
    e.preventDefault();
    if (customAmount && Number(customAmount) > 0) {
      addFunds(g.id, g.savedAmount, Number(customAmount));
      setCustomAmount('');
    }
  };

  return (
    <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
       <div>
         <div className="flex-between mb-2">
           <h3 className="title-md">{g.title}</h3>
           <button onClick={() => deleteGoal(g.id)} className="btn btn-outline" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem', border: 'none', color: 'var(--danger)' }}>Remove</button>
         </div>
         <div className="flex-between text-sm mb-2" style={{ fontWeight: '500' }}>
           <span style={{ color: 'var(--primary)' }}>{formatCurrency(g.savedAmount)} saved</span>
           <span style={{ color: 'var(--text-muted)' }}>Target: {formatCurrency(g.targetAmount)}</span>
         </div>
         
         <div style={{ width: '100%', height: '10px', background: 'rgba(79, 70, 229, 0.1)', borderRadius: '5px', overflow: 'hidden', marginBottom: '1.25rem' }}>
           <div style={{ height: '100%', width: `${progress}%`, background: progress === 100 ? 'var(--success)' : 'var(--primary)', transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }} />
         </div>
       </div>
       
       {progress < 100 ? (
         <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: 'auto' }}>
           <div className="flex-between" style={{ gap: '0.5rem' }}>
             <button onClick={() => addFunds(g.id, g.savedAmount, 1000)} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>+ ₹1K</button>
             <button onClick={() => addFunds(g.id, g.savedAmount, 5000)} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>+ ₹5K</button>
             <button onClick={() => addFunds(g.id, g.savedAmount, 10000)} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}>+ ₹10K</button>
           </div>
           <form onSubmit={handleCustomAdd} style={{ display: 'flex', gap: '0.5rem' }}>
             <input type="number" className="input-field" style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }} placeholder="Custom amount..." value={customAmount} onChange={(e) => setCustomAmount(e.target.value)} min="1" required />
             <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>Add</button>
           </form>
         </div>
       ) : (
         <p className="text-success text-center mt-auto" style={{ fontWeight: '600', padding: '0.5rem 0' }}>Goal Completed! 🎉</p>
       )}
    </div>
  )
};

const Goals = () => {
  const { goals, addGoal, updateGoal, deleteGoal } = useGoals();
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  
  const handleAdd = (e) => {
    e.preventDefault();
    if (title && targetAmount) {
      addGoal({ title, targetAmount: Number(targetAmount), savedAmount: 0 });
      setTitle(''); setTargetAmount('');
    }
  };

  const addFunds = (id, currentSaved, amountToAdd) => {
     updateGoal(id, { savedAmount: currentSaved + amountToAdd });
  };

  return (
    <div>
      <h2 className="title-xl mb-6">Savings Goals</h2>
      
      <div className="glass-card mb-6">
        <h3 className="title-md mb-4">Create New Goal</h3>
        <form onSubmit={handleAdd} className="flex-between" style={{ gap: '1rem', flexWrap: 'wrap' }}>
           <input className="input-field" style={{ flex: 1, minWidth: '200px' }} placeholder="Goal Name (e.g. 💻 Laptop)" value={title} onChange={(e) => setTitle(e.target.value)} required />
           <input type="number" className="input-field" style={{ flex: 1, minWidth: '200px' }} placeholder="Target Amount (e.g. 80000)" value={targetAmount} onChange={(e) => setTargetAmount(e.target.value)} required />
           <button type="submit" className="btn btn-primary">Create Goal</button>
        </form>
      </div>
      
      <div className="grid-2">
        {goals.map(g => (
          <GoalItem key={g.id} goal={g} deleteGoal={deleteGoal} addFunds={addFunds} />
        ))}
      </div>
    </div>
  );
}

export default Goals;
