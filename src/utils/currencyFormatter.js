export const formatCurrency = (amount) => {
  let settings = {};
  try {
    const settingsJson = localStorage.getItem('settings');
    settings = settingsJson ? JSON.parse(settingsJson) : {};
    if (typeof settings !== 'object' || Array.isArray(settings)) settings = {};
  } catch {
    settings = {};
  }
  const { currency = 'INR', numberFormat = 'indian' } = settings;

  const num = Number(amount);
  let locale = 'en-IN';
  let currencyCode = currency || 'INR';

  if (numberFormat === 'international') locale = 'en-US';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(num);
};
