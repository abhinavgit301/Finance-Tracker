import React, { useState, useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';
import { useDebounce } from '../hooks/useDebounce';
import { Link } from 'react-router-dom';

const categories = ['All', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Salary', 'Investment', 'Other'];

const Transactions = () => {
  const { transactions, deleteTransaction, setIsAddModalOpen, setEditingTransaction } = useTransactions();
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date_desc'); // date_desc, date_asc, amount_desc, amount_asc
  
  const debouncedSearch = useDebounce(searchTerm, 300);

  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...transactions];
    
    // Search
    if (debouncedSearch) {
      const lowerSearch = debouncedSearch.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        (t.notes && t.notes.toLowerCase().includes(lowerSearch))
      );
    }
    
    // Filter Type
    if (filterType !== 'all') {
       result = result.filter(t => t.type === filterType);
    }
    
    // Filter Category
    if (filterCategory !== 'All') {
       result = result.filter(t => t.category === filterCategory);
    }
    
    // Sort
    result.sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date_asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount_desc') return Number(b.amount) - Number(a.amount);
      if (sortBy === 'amount_asc') return Number(a.amount) - Number(b.amount);
      return 0;
    });
    
    return result;
  }, [transactions, debouncedSearch, filterType, filterCategory, sortBy]);

  return (
    <div style={{ paddingBottom: '2rem' }}>
      <div className="flex-between mb-6">
        <h2 className="title-xl">Transactions</h2>
        <button onClick={() => { setEditingTransaction(null); setIsAddModalOpen(true); }} className="btn btn-primary">+ Add New</button>
      </div>
      
      {/* Filters & Search */}
      <div className="glass-card mb-6 grid-3" style={{ padding: '1.25rem 1.5rem', gap: '1rem', alignItems: 'end' }}>
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">Search</label>
          <input 
            type="text" 
            className="input-field" 
            placeholder="Search titles/notes..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">Type</label>
          <select className="input-field" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">Category</label>
          <select className="input-field" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        
        <div className="input-group" style={{ marginBottom: 0 }}>
          <label className="input-label">Sort By</label>
          <select className="input-field" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date_desc">Date (Newest)</option>
            <option value="date_asc">Date (Oldest)</option>
            <option value="amount_desc">Amount (Highest)</option>
            <option value="amount_asc">Amount (Lowest)</option>
          </select>
        </div>
      </div>
      
      {/* List */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {filteredAndSortedTransactions.length > 0 ? (
          filteredAndSortedTransactions.map(transaction => (
            <TransactionCard 
              key={transaction.id} 
              transaction={transaction} 
              onDelete={deleteTransaction}
              onEdit={(t) => {
                setEditingTransaction(t);
                setIsAddModalOpen(true);
              }}
            />
          ))
        ) : (
          <div className="glass-card text-center" style={{ padding: '4rem 2rem', marginTop: '1rem' }}>
            <p className="title-lg mb-2 text-primary" style={{ opacity: 0.5 }}>📭</p>
            <p className="title-md mb-2">No transactions found</p>
            <p className="text-sm">Try adjusting your filters or add a new transaction.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
