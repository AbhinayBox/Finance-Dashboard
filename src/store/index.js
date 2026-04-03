import { configureStore } from '@reduxjs/toolkit';
import transactionsReducer from './slices/transactionsSlice';
import uiReducer from './slices/uiSlice';
import roleReducer from './slices/roleSlice';

const loadState = () => {
  try {
    const serialized = localStorage.getItem('nexus_state');
    if (!serialized) return undefined;
    return JSON.parse(serialized);
  } catch {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serialized = JSON.stringify({
      transactions: state.transactions,
      role: state.role,
    });
    localStorage.setItem('nexus_state', serialized);
  } catch {}
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    ui: uiReducer,
    role: roleReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
