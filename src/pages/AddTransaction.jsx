import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTransactions } from '../hooks/useTransactions';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Must be a positive number').required('Amount is required').typeError('Amount must be a valid number'),
  category: yup.string().required('Category is required'),
  date: yup.date().required('Date is required').typeError('Valid date is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean()
});

const categories = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Salary', 'Investment', 'Other'];

const AddTransaction = () => {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false
    }
  });

  const onSubmit = (data) => {
    addTransaction(data);
    toast.success('Transaction added successfully!');
    reset();
    navigate('/transactions');
  };

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto' }}>
      <h2 className="title-xl mb-6">Add Transaction</h2>
      
      <div className="glass-card">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Title</label>
              <input type="text" className="input-field" {...register('title')} placeholder="e.g. Grocery Shopping" />
              {errors.title && <span className="error-text">{errors.title.message}</span>}
            </div>

            <div className="input-group">
              <label className="input-label">Amount (₹)</label>
              <input type="number" step="0.01" className="input-field" {...register('amount')} placeholder="0.00" />
              {errors.amount && <span className="error-text">{errors.amount.message}</span>}
            </div>
          </div>
          
          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Type</label>
              <select className="input-field" {...register('type')}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
              {errors.type && <span className="error-text">{errors.type.message}</span>}
            </div>

            <div className="input-group">
              <label className="input-label">Category</label>
              <select className="input-field" {...register('category')}>
                <option value="">Select Category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {errors.category && <span className="error-text">{errors.category.message}</span>}
            </div>
          </div>

          <div className="grid-2">
            <div className="input-group">
              <label className="input-label">Date</label>
              <input type="date" className="input-field" {...register('date')} />
              {errors.date && <span className="error-text">{errors.date.message}</span>}
            </div>
            
            <div className="input-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.75rem', marginTop: '1.75rem' }}>
              <input type="checkbox" id="recurring" {...register('recurring')} style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--primary)', cursor: 'pointer' }} />
              <label htmlFor="recurring" className="input-label" style={{ cursor: 'pointer', marginBottom: 0 }}>Mark as Recurring</label>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Notes (Optional)</label>
            <textarea className="input-field" rows="3" {...register('notes')} placeholder="Add any details..."></textarea>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
