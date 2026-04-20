import { useContext } from 'react';
import { FinanceContext } from '../context/FinanceContextData';

export const useSettings = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useSettings must be used within a FinanceProvider');
  }

  const formatCurrency = (amount) => {
    const { currency, numberFormat, hideBalances } = context.settings;
    if (hideBalances) return '****';

    const num = Number(amount);
    let locale = 'en-IN';
    let currencyCode = 'INR';

    if (numberFormat === 'international') locale = 'en-US';

    if (currency === 'USD') currencyCode = 'USD';
    else if (currency === 'EUR') currencyCode = 'EUR';
    else if (currency === 'GBP') currencyCode = 'GBP';

    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(num);
  };

  return {
    settings: context.settings,
    updateSettings: context.updateSettings,
    user: context.user,
    updateUser: context.updateUser,
    formatCurrency
  };
};
