import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  darkMode: true,
  activeTab: 'dashboard',
  sidebarOpen: false,
  modalOpen: false,
  editingTransaction: null,
  notification: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      if (state.darkMode) {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.classList.add('light');
      }
    },
    setActiveTab: (state, action) => {
      state.activeTab = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    openModal: (state, action) => {
      state.modalOpen = true;
      state.editingTransaction = action.payload || null;
    },
    closeModal: (state) => {
      state.modalOpen = false;
      state.editingTransaction = null;
    },
    showNotification: (state, action) => {
      state.notification = action.payload;
    },
    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const {
  toggleDarkMode,
  setActiveTab,
  toggleSidebar,
  openModal,
  closeModal,
  showNotification,
  clearNotification,
} = uiSlice.actions;

export const selectDarkMode = (state) => state.ui.darkMode;
export const selectActiveTab = (state) => state.ui.activeTab;
export const selectModalOpen = (state) => state.ui.modalOpen;
export const selectEditingTransaction = (state) => state.ui.editingTransaction;
export const selectNotification = (state) => state.ui.notification;
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;

export default uiSlice.reducer;
