import React from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { formatCurrency } from '../utils/currencyFormatter';
import { MdDownload, MdPrint } from 'react-icons/md';

const Reports = () => {
  const { transactions } = useTransactions();
  
  const downloadCSV = () => {
    const headers = ['Date', 'Title', 'Category', 'Type', 'Amount', 'Notes'];
    const rows = transactions.map(t => [
      t.date,
      `"${t.title.replace(/"/g, '""')}"`,
      t.category,
      t.type,
      t.amount,
      `"${(t.notes || '').replace(/"/g, '""')}"`
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(',') + "\n" 
      + rows.map(e => e.join(',')).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "financial_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + Number(b.amount), 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + Number(b.amount), 0);

  return (
    <div>
      <div className="flex-between mb-6">
        <h2 className="title-xl">Export & Reports</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={downloadCSV} className="btn btn-outline"><MdDownload /> Export CSV</button>
          <button onClick={handlePrint} className="btn btn-primary"><MdPrint /> Print Report (PDF)</button>
        </div>
      </div>
      
      <div className="glass-card mb-6" id="printable-report">
         <h3 className="title-lg mb-4 text-center">Monthly Financial Summary</h3>
         
         <div className="grid-3 mb-6 text-center">
            <div style={{ padding: '1.5rem', background: 'rgba(0, 0, 0, 0.12)', borderRadius: 'var(--radius-md)' }}>
              <p className="text-sm">Total Transactions</p>
              <h4 className="title-lg">{transactions.length}</h4>
            </div>
            <div style={{ padding: '1.5rem', background: 'rgba(15, 174, 87, 0.12)', borderRadius: 'var(--radius-md)' }}>
              <p className="text-sm" style={{ color: 'var(--success)' }}>Net Balance</p>
              <h4 className="title-lg text-success">{formatCurrency(income - expense)}</h4>
            </div>
            <div style={{ padding: '1.5rem', background: 'rgba(78, 70, 229, 0.12)', borderRadius: 'var(--radius-md)' }}>
              <p className="text-sm text-primary">Savings Rate</p>
              <h4 className="title-lg text-primary">{income > 0 ? ((income - expense) / income * 100).toFixed(1) : 0}%</h4>
            </div>
         </div>

         {/* Transactions Table for Report */}
         <div style={{ marginTop: '3rem' }}>
           <h4 className="title-md mb-4 text-center">Transaction History</h4>
           <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
             <thead>
               <tr style={{ borderBottom: '2px solid var(--border)', textAlign: 'left' }}>
                 <th style={{ padding: '0.75rem 0.5rem' }}>Date</th>
                 <th style={{ padding: '0.75rem 0.5rem' }}>Title</th>
                 <th style={{ padding: '0.75rem 0.5rem' }}>Category</th>
                 <th style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>Amount</th>
               </tr>
             </thead>
             <tbody>
               {[...transactions].sort((a,b) => new Date(b.date) - new Date(a.date)).map(t => (
                 <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                   <td style={{ padding: '0.75rem 0.5rem', color: 'var(--text-muted)' }}>{new Date(t.date).toLocaleDateString()}</td>
                   <td style={{ padding: '0.75rem 0.5rem', fontWeight: 500 }}>{t.title}</td>
                   <td style={{ padding: '0.75rem 0.5rem' }}>
                     <span className={t.type === 'income' ? 'badge badge-income' : 'badge badge-expense'} style={{ padding: '0.1rem 0.5rem' }}>
                       {t.category}
                     </span>
                   </td>
                   <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right', fontWeight: 600, color: t.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                     {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>

      </div>
    </div>
  );
};

export default Reports;
