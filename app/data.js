// Alvarez household, November 2026. All figures are real data for this
// site: income, a budget per category, every transaction, the bills
// and the savings goals. Totals on screen are always computed from
// these lists, so the numbers on every page agree with each other.

export const HOUSEHOLD = {
  name: 'Alvarez household',
  month: 'November 2026',
  members: ['Maya Alvarez', 'Carlos Alvarez', 'Sofia Alvarez', 'Leo Alvarez'],
};

export const INCOME = [
  { source: 'Maya, salary', amount: 3200, date: '2026-11-01' },
  { source: 'Carlos, salary', amount: 2200, date: '2026-11-01' },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', budget: 1450, color: '#2f6f5e' },
  { id: 'groceries', name: 'Groceries', budget: 650, color: '#4a9e6d' },
  { id: 'utilities', name: 'Utilities', budget: 280, color: '#7a9e4a' },
  { id: 'transport', name: 'Transport', budget: 320, color: '#c98a2e' },
  { id: 'dining', name: 'Dining out', budget: 240, color: '#c25e4a' },
  { id: 'kids', name: 'Kids', budget: 300, color: '#5e7fb8' },
  { id: 'health', name: 'Health', budget: 180, color: '#8a6fb8' },
  { id: 'fun', name: 'Fun', budget: 200, color: '#b85e8a' },
  { id: 'savings', name: 'Savings', budget: 900, color: '#2f6f5e' },
];

// date, description, category, amount in dollars
export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Rent, November', category: 'housing', amount: 1450 },
  { date: '2026-11-01', desc: 'Transfer to savings', category: 'savings', amount: 900 },
  { date: '2026-11-02', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 128 },
  { date: '2026-11-03', desc: 'Fuel, Shell', category: 'transport', amount: 45 },
  { date: '2026-11-04', desc: 'School lunches, Sofia and Leo', category: 'kids', amount: 85 },
  { date: '2026-11-05', desc: 'Electricity bill', category: 'utilities', amount: 118 },
  { date: '2026-11-06', desc: 'Dinner, La Cantina', category: 'dining', amount: 58 },
  { date: '2026-11-07', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 96 },
  { date: '2026-11-08', desc: 'Cinema, family film', category: 'fun', amount: 48 },
  { date: '2026-11-09', desc: 'Pharmacy, cold medicine', category: 'health', amount: 35 },
  { date: '2026-11-10', desc: 'Fuel, Shell', category: 'transport', amount: 62 },
  { date: '2026-11-11', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 142 },
  { date: '2026-11-12', desc: 'Water bill', category: 'utilities', amount: 68 },
  { date: '2026-11-13', desc: 'Lunch, work canteen', category: 'dining', amount: 36 },
  { date: '2026-11-14', desc: 'Kids shoes, Leo', category: 'kids', amount: 64 },
  { date: '2026-11-15', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 87 },
  { date: '2026-11-16', desc: 'Bus passes, Maya and Carlos', category: 'transport', amount: 38 },
  { date: '2026-11-17', desc: 'Dinner, Sushi Bar', category: 'dining', amount: 71 },
  { date: '2026-11-18', desc: 'Internet, November', category: 'utilities', amount: 57 },
  { date: '2026-11-19', desc: 'Dentist check, Sofia', category: 'health', amount: 60 },
  { date: '2026-11-20', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 104 },
  { date: '2026-11-21', desc: 'Concert tickets, Carlos', category: 'fun', amount: 58 },
  { date: '2026-11-22', desc: 'Car insurance, monthly', category: 'transport', amount: 120 },
  { date: '2026-11-23', desc: 'After school activities', category: 'kids', amount: 92 },
  { date: '2026-11-24', desc: 'Weekly shop, Green Market', category: 'groceries', amount: 55 },
  { date: '2026-11-25', desc: 'Dinner, Pizza Place', category: 'dining', amount: 60 },
  { date: '2026-11-26', desc: 'Parking, city centre', category: 'transport', amount: 33 },
  { date: '2026-11-27', desc: 'Books, Sofia', category: 'kids', amount: 43 },
  { date: '2026-11-28', desc: 'Family outing, park and picnic', category: 'fun', amount: 70 },
  { date: '2026-11-28', desc: 'Takeaway, Friday night', category: 'dining', amount: 42 },
];

export const BILLS = [
  { name: 'Rent', amount: 1450, due: '2026-12-01', paid: false, category: 'housing' },
  { name: 'Electricity, estimated', amount: 120, due: '2026-12-05', paid: false, category: 'utilities' },
  { name: 'Internet', amount: 57, due: '2026-12-10', paid: false, category: 'utilities' },
  { name: 'Car insurance', amount: 120, due: '2026-12-15', paid: false, category: 'transport' },
  { name: 'School lunches, December', amount: 85, due: '2026-12-18', paid: false, category: 'kids' },
  { name: 'Rent, November', amount: 1450, due: '2026-11-01', paid: true, category: 'housing' },
  { name: 'Internet, November', amount: 57, due: '2026-11-18', paid: true, category: 'utilities' },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', goal: 8000, saved: 5400, note: 'Six months of rent, kept separate.' },
  { id: 'holiday', name: 'Summer holiday', goal: 1200, saved: 640, note: 'A week by the sea in July.' },
  { id: 'car', name: 'Next car', goal: 6000, saved: 1150, note: 'Replace the old car in two years.' },
];
