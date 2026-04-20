import React from 'react';
import { MdDelete, MdEdit, MdRepeat } from 'react-icons/md';
import { formatCurrency } from '../utils/currencyFormatter';

const TransactionCard = ({ transaction, onDelete, onEdit }) => {
  const isIncome = transaction.type === 'income';
  
  return (
    <div className="glass-card flex-between" style={{ marginBottom: '1rem', padding: '1rem 1.5rem', transition: 'transform 0.2s', cursor: 'default' }}
         onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
         onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h3 className="title-md">{transaction.title}</h3>
          {transaction.recurring && (
            <span style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', background: 'rgba(79, 70, 229, 0.1)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.75rem' }} title="Recurring">
              <MdRepeat size={14} style={{ marginRight: '2px' }}/> Recurring
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <span className={isIncome ? 'badge badge-income' : 'badge badge-expense'} style={{ padding: '0.1rem 0.5rem' }}>
             {transaction.category}
          </span>
          <span>•</span>
          <span>{new Date(transaction.date).toLocaleDateString()}</span>
        </div>
        {transaction.notes && <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', color: 'var(--text-main)' }}>{transaction.notes}</p>}
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
        <span className="title-lg" style={{ color: isIncome ? 'var(--success)' : 'var(--danger)' }}>
          {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
        </span>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {onEdit && (
            <button className="btn btn-outline" style={{ padding: '0.35rem 0.5rem', borderRadius: '6px' }} onClick={() => onEdit(transaction)}>
              <MdEdit size={16} />
            </button>
          )}
          {onDelete && (
             <button className="btn btn-danger" style={{ padding: '0.35rem 0.5rem', borderRadius: '6px' }} onClick={() => onDelete(transaction.id)}>
               <MdDelete size={16} />
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionCard;
