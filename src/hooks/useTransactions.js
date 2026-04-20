import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContextData';

export const useTransactions = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useTransactions must be used within a FinanceProvider');
  }
  return context;
};
