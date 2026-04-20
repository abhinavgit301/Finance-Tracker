import React, { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useTransactions } from '../hooks/useTransactions';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const schema = yup.object().shape({
  title: yup.string().required('Title is required'),
  amount: yup.number().positive('Must be greater than 0').required('Amount is required').typeError('Must be a number'),
  category: yup.string().required('Category is required'),
  date: yup.date().required('Date is required').typeError('Valid date required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
  recurringFrequency: yup.string().oneOf(['daily', 'weekly', 'monthly', 'yearly'])
});

const categories = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions', 'Salary', 'Investment', 'Other'];

const AddTransactionModal = () => {
  const { addTransaction, updateTransaction, isAddModalOpen, setIsAddModalOpen, editingTransaction, setEditingTransaction } = useTransactions();
  
  const { register, handleSubmit, formState: { errors }, reset, control } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: 'expense',
      date: new Date().toISOString().split('T')[0],
      recurring: false,
      recurringFrequency: 'monthly'
    }
  });

  const isRecurring = useWatch({ control, name: 'recurring' });

  useEffect(() => {
    if (isAddModalOpen) {
      if (editingTransaction) {
        reset({
          title: editingTransaction.title,
          amount: editingTransaction.amount,
          type: editingTransaction.type,
          category: editingTransaction.category,
          date: editingTransaction.date,
          recurring: editingTransaction.recurring || false,
          recurringFrequency: editingTransaction.recurringFrequency || 'monthly',
          notes: editingTransaction.notes || ''
        });
      } else {
        reset({
          type: 'expense',
          date: new Date().toISOString().split('T')[0],
          recurring: false,
          recurringFrequency: 'monthly',
          title: '',
          amount: '',
          category: '',
          notes: ''
        });
      }
    }
  }, [isAddModalOpen, editingTransaction, reset]);

  const handleClose = () => {
    setIsAddModalOpen(false);
    setTimeout(() => setEditingTransaction(null), 200);
  };

  const onSubmit = (data) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, data);
      toast.success('Transaction updated successfully!');
    } else {
      addTransaction(data);
      toast.success('Transaction added successfully!');
    }
    handleClose();
  };

  return (
    <AnimatePresence>
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={handleClose}>
          <Motion.div 
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
          >
            <button className="modal-close" onClick={handleClose}>&times;</button>
            <h2 className="title-xl mb-6">{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
            
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Title</label>
                  <input type="text" className="input-field" {...register('title')} placeholder="e.g. Grocery" />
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
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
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
                
                <div className="flex-column" style={{ marginTop: '1.75rem' }}>
                  <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}>
                    <input type="checkbox" id="recurring" {...register('recurring')} style={{ width: '1.25rem', height: '1.25rem', accentColor: 'var(--primary)', cursor: 'pointer' }} />
                    <label htmlFor="recurring" className="input-label" style={{ cursor: 'pointer', marginBottom: 0 }}>Mark as Recurring</label>
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isRecurring && (
                  <Motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: 'auto', opacity: 1, marginTop: '1rem' }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="input-group" style={{ background: 'rgba(79, 70, 229, 0.05)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                      <label className="input-label text-primary">Recurring Frequency</label>
                      <select className="input-field" {...register('recurringFrequency')} style={{ borderColor: 'var(--primary)' }}>
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="yearly">Yearly</option>
                      </select>
                    </div>
                  </Motion.div>
                )}
              </AnimatePresence>

              <div className="input-group" style={{ marginTop: '1rem' }}>
                <label className="input-label">Notes (Optional)</label>
                <textarea className="input-field" rows="3" {...register('notes')} placeholder="Add any details..."></textarea>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={handleClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                  {editingTransaction ? 'Update Transaction' : 'Save Transaction'}
                </button>
              </div>
            </form>
          </Motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddTransactionModal;
