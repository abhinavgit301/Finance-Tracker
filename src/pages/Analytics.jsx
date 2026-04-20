import React, { useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { 
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as BarTooltip,
  LineChart, Line
} from 'recharts';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#14b8a6', '#f97316'];

const Analytics = () => {
  const { transactions } = useTransactions();

  const chartData = useMemo(() => {
    // 1. Expense by Category (Pie Chart)
    const expenseByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + Number(curr.amount);
        return acc;
      }, {});
      
    const pieData = Object.entries(expenseByCategory).map(([name, value]) => ({ name, value }));

    // 2. Income vs Expense
    const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + Number(t.amount), 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Number(t.amount), 0);
    const barData = [
      { name: 'Income', amount: income },
      { name: 'Expense', amount: expense }
    ];

    // 3. Monthly Spending Trend (Line Chart)
    const expenseByDate = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => {
        const dateObj = new Date(curr.date);
        const dateKey = `${dateObj.getDate()}/${dateObj.getMonth() + 1}`;
        acc[dateKey] = (acc[dateKey] || 0) + Number(curr.amount);
        return acc;
      }, {});
      
    const lineData = Object.entries(expenseByDate)
       .map(([date, amount]) => ({ date, amount }))
       .sort((a,b) => {
         const [d1, m1] = a.date.split('/');
         const [d2, m2] = b.date.split('/');
         return new Date(2025, m1-1, d1) - new Date(2025, m2-1, d2);
       });

    return { pieData, barData, lineData };
  }, [transactions]);

  return (
    <div>
      <h2 className="title-xl mb-6">Financial Analytics</h2>
      
      {transactions.length === 0 ? (
        <div className="glass-card text-center" style={{ padding: '4rem 2rem' }}>
          <p className="title-md mb-2">No data available for analytics</p>
          <p className="text-sm">Start adding transactions to visualize your spending habits.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '2rem' }}>
          <div className="grid-2">
            <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
              <h3 className="title-md mb-4 text-center">Expense by Category</h3>
              <div style={{ flex: 1, minHeight: 0 }}>
                {chartData.pieData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={chartData.pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                        {chartData.pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <PieTooltip formatter={(value) => `₹${value}`} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <p className="text-sm">No expense data.</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="glass-card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
              <h3 className="title-md mb-4 text-center">Income vs Expense</h3>
              <div style={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData.barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <BarTooltip cursor={{fill: 'rgba(0,0,0,0.05)'}} formatter={(value) => `₹${value}`} />
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                      {chartData.barData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.name === 'Income' ? 'var(--success)' : 'var(--danger)'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          
          <div className="glass-card" style={{ height: '450px', display: 'flex', flexDirection: 'column' }}>
            <h3 className="title-md mb-4 text-center">Spending Trend Over Time</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
              {chartData.lineData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData.lineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <BarTooltip formatter={(value) => `₹${value}`} />
                    <Line type="monotone" dataKey="amount" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--primary)' }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                 <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <p className="text-sm">No expenses over time recorded yet.</p>
                  </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;
