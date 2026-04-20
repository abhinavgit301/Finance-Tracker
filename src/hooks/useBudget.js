import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContextData';

export const useBudget = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useBudget must be used within a FinanceProvider');
  }
  
  const { transactions, budget, updateBudget } = context;
  
  // Calculate total expenses for current month
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    })
    .reduce((acc, curr) => acc + Number(curr.amount), 0);
    
  const remainingBudget = budget.monthlyBudget - totalExpenses;
  const percentageUsed = budget.monthlyBudget > 0 
    ? (totalExpenses / budget.monthlyBudget) * 100 
    : 0;

  return {
    monthlyBudget: budget.monthlyBudget,
    totalExpenses,
    remainingBudget,
    percentageUsed,
    updateBudget
  };
};
