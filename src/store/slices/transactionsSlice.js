import { createSlice } from '@reduxjs/toolkit';
import { mockTransactions } from '../../data/mockData';
import { v4 as uuidv4 } from 'uuid';

const initialState = {
  items: mockTransactions,
  filters: {
    search: '',
    type: 'all',
    category: 'all',
    dateRange: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  },
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.items.unshift({ ...action.payload, id: uuidv4() });
    },
    updateTransaction: (state, action) => {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteTransaction: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
});

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setFilter,
  resetFilters,
} = transactionsSlice.actions;

// Selectors
export const selectAllTransactions = (state) => state.transactions.items;
export const selectFilters = (state) => state.transactions.filters;

export const selectFilteredTransactions = (state) => {
  const { items, filters } = state.transactions;
  let result = [...items];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== 'all') {
    result = result.filter((t) => t.type === filters.type);
  }

  if (filters.category !== 'all') {
    result = result.filter((t) => t.category === filters.category);
  }

  if (filters.dateRange !== 'all') {
    const now = new Date();
    const cutoff = new Date();
    if (filters.dateRange === '7d') cutoff.setDate(now.getDate() - 7);
    else if (filters.dateRange === '30d') cutoff.setDate(now.getDate() - 30);
    else if (filters.dateRange === '90d') cutoff.setDate(now.getDate() - 90);
    else if (filters.dateRange === '6m') cutoff.setMonth(now.getMonth() - 6);
    result = result.filter((t) => new Date(t.date) >= cutoff);
  }

  result.sort((a, b) => {
    let valA, valB;
    if (filters.sortBy === 'date') {
      valA = new Date(a.date);
      valB = new Date(b.date);
    } else if (filters.sortBy === 'amount') {
      valA = a.amount;
      valB = b.amount;
    } else if (filters.sortBy === 'description') {
      valA = a.description.toLowerCase();
      valB = b.description.toLowerCase();
    }
    if (valA < valB) return filters.sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return filters.sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  return result;
};

export const selectSummary = (state) => {
  const items = state.transactions.items;
  const income = items.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = items.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, balance: income - expense };
};

export default transactionsSlice.reducer;
