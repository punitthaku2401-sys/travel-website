export const DESTINATION_PRICES = {
  'Leh Ladakh': 15000,
  Manali: 8500,
  'Spiti Valley': 12000,
  Rishikesh: 6000,
  Kasol: 7500,
};

export const ADVANCE_PAYMENT_AMOUNT = 1;

export const calculateTripAmount = (destination, travelers = 1) => {
  const base = DESTINATION_PRICES[destination] || 8000;
  const count = Math.max(1, Number(travelers) || 1);
  return base * count;
};

export const getAdvancePaymentAmount = () => ADVANCE_PAYMENT_AMOUNT;

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
