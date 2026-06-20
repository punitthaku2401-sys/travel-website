const DESTINATION_PRICES = {
  'Leh Ladakh': 15000,
  Manali: 8500,
  'Spiti Valley': 12000,
  Rishikesh: 6000,
  Kasol: 7500,
};

const ADVANCE_PAYMENT_AMOUNT = 1;

const calculateTripAmount = (destination, travelers = 1) => {
  const base = DESTINATION_PRICES[destination] || 8000;
  const count = Math.max(1, Number(travelers) || 1);
  return base * count;
};

const getAdvancePaymentAmount = () => ADVANCE_PAYMENT_AMOUNT;

module.exports = {
  DESTINATION_PRICES,
  ADVANCE_PAYMENT_AMOUNT,
  calculateTripAmount,
  getAdvancePaymentAmount,
};
