import { v4 as uuidv4 } from 'uuid';

export const CATEGORIES = [
  { id: 'food', label: 'Food & Dining', color: '#C8FF00', icon: '🍜' },
  { id: 'transport', label: 'Transport', color: '#00FFD1', icon: '🚌' },
  { id: 'shopping', label: 'Shopping', color: '#FFB800', icon: '🛍️' },
  { id: 'entertainment', label: 'Entertainment', color: '#FF3366', icon: '🎬' },
  { id: 'health', label: 'Health', color: '#A78BFA', icon: '💊' },
  { id: 'utilities', label: 'Utilities', color: '#60A5FA', icon: '⚡' },
  { id: 'salary', label: 'Salary', color: '#34D399', icon: '💼' },
  { id: 'freelance', label: 'Freelance', color: '#FB923C', icon: '💻' },
  { id: 'investment', label: 'Investment', color: '#F472B6', icon: '📈' },
  { id: 'rent', label: 'Rent', color: '#94A3B8', icon: '🏠' },
  { id: 'education', label: 'Education', color: '#67E8F9', icon: '📚' },
  { id: 'other', label: 'Other', color: '#D1D5DB', icon: '💰' },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateTransactions = () => {
  const transactions = [];
  const now = new Date();

  // Last 6 months
  for (let month = 5; month >= 0; month--) {
    const date = new Date(now.getFullYear(), now.getMonth() - month, 1);

    // Salary
    transactions.push({
      id: uuidv4(),
      date: new Date(date.getFullYear(), date.getMonth(), 1).toISOString(),
      description: 'Monthly Salary — Tech Corp',
      amount: 85000 + rand(-5000, 5000),
      category: 'salary',
      type: 'income',
      status: 'completed',
    });

    // Freelance
    if (month % 2 === 0) {
      transactions.push({
        id: uuidv4(),
        date: new Date(date.getFullYear(), date.getMonth(), rand(5, 15)).toISOString(),
        description: 'Freelance Project — UI Design',
        amount: rand(15000, 35000),
        category: 'freelance',
        type: 'income',
        status: 'completed',
      });
    }

    // Investment returns
    if (rand(0, 1)) {
      transactions.push({
        id: uuidv4(),
        date: new Date(date.getFullYear(), date.getMonth(), rand(10, 20)).toISOString(),
        description: 'Dividend — Index Fund',
        amount: rand(2000, 8000),
        category: 'investment',
        type: 'income',
        status: 'completed',
      });
    }

    // Expenses
    const expenseTemplates = [
      { desc: 'Zomato / Swiggy Orders', cat: 'food', min: 500, max: 3000 },
      { desc: 'Restaurant Dining', cat: 'food', min: 800, max: 4000 },
      { desc: 'Ola / Uber Rides', cat: 'transport', min: 300, max: 2000 },
      { desc: 'Monthly Metro Pass', cat: 'transport', min: 400, max: 400 },
      { desc: 'Amazon Shopping', cat: 'shopping', min: 1500, max: 12000 },
      { desc: 'Flipkart Order', cat: 'shopping', min: 500, max: 8000 },
      { desc: 'Netflix Subscription', cat: 'entertainment', min: 649, max: 649 },
      { desc: 'Spotify Premium', cat: 'entertainment', min: 119, max: 119 },
      { desc: 'Movie Tickets', cat: 'entertainment', min: 500, max: 1500 },
      { desc: 'Gym Membership', cat: 'health', min: 1500, max: 2500 },
      { desc: 'Pharmacy', cat: 'health', min: 200, max: 2000 },
      { desc: 'Electricity Bill', cat: 'utilities', min: 1200, max: 4000 },
      { desc: 'Internet Bill', cat: 'utilities', min: 799, max: 1299 },
      { desc: 'House Rent', cat: 'rent', min: 25000, max: 25000 },
      { desc: 'Udemy Course', cat: 'education', min: 499, max: 3999 },
    ];

    expenseTemplates.forEach((t, i) => {
      if (rand(0, 3) > 0) {
        transactions.push({
          id: uuidv4(),
          date: new Date(date.getFullYear(), date.getMonth(), rand(1, 28)).toISOString(),
          description: t.desc,
          amount: rand(t.min, t.max),
          category: t.cat,
          type: 'expense',
          status: rand(0, 5) > 0 ? 'completed' : 'pending',
        });
      }
    });
  }

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const mockTransactions = generateTransactions();

export const getMonthlyData = (transactions) => {
  const months = {};
  transactions.forEach((t) => {
    const d = new Date(t.date);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
    if (!months[key]) months[key] = { key, label, income: 0, expense: 0, balance: 0 };
    if (t.type === 'income') months[key].income += t.amount;
    else months[key].expense += t.amount;
  });
  return Object.values(months)
    .sort((a, b) => a.key.localeCompare(b.key))
    .map((m) => ({ ...m, balance: m.income - m.expense }));
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totals = {};
  expenses.forEach((t) => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });
  return Object.entries(totals)
    .map(([id, value]) => ({ ...getCategoryById(id), value }))
    .sort((a, b) => b.value - a.value);
};

export const getInsights = (transactions) => {
  const monthly = getMonthlyData(transactions);
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const last = monthly[monthly.length - 1];
  const prev = monthly[monthly.length - 2];

  const topSpend = categoryBreakdown[0];
  const totalIncome = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  const expenseChange = prev && prev.expense > 0
    ? ((last.expense - prev.expense) / prev.expense) * 100
    : 0;

  const incomeChange = prev && prev.income > 0
    ? ((last.income - prev.income) / prev.income) * 100
    : 0;

  return {
    topSpend,
    savingsRate,
    expenseChange,
    incomeChange,
    currentMonthIncome: last?.income || 0,
    currentMonthExpense: last?.expense || 0,
    avgMonthlyExpense: monthly.reduce((s, m) => s + m.expense, 0) / (monthly.length || 1),
  };
};
