import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectActiveTab, selectDarkMode, selectNotification, clearNotification } from './store/slices/uiSlice';
import Sidebar from './components/Layout/Sidebar';
import TopBar from './components/Layout/TopBar';
import Ticker from './components/Layout/Ticker';
import Dashboard from './components/Dashboard/Dashboard';
import Transactions from './components/Transactions/Transactions';
import Insights from './components/Insights/Insights';
import TransactionModal from './components/Transactions/TransactionModal';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const activeTab = useSelector(selectActiveTab);
  const darkMode = useSelector(selectDarkMode);
  const notification = useSelector(selectNotification);
  const dispatch = useDispatch();

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => dispatch(clearNotification()), 3000);
      return () => clearTimeout(t);
    }
  }, [notification, dispatch]);

  const tabComponents = {
    dashboard: <Dashboard />,
    transactions: <Transactions />,
    insights: <Insights />,
  };

  return (
    <div className={`min-h-screen grid-bg ${darkMode ? 'dark' : 'light'}`}>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          <Ticker />

          {/* Page Content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="h-full"
              >
                {tabComponents[activeTab]}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Transaction Modal */}
      <TransactionModal />

      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-50"
          >
            <div className={`
              flex items-center gap-3 px-5 py-3 rounded-none font-mono text-sm font-medium
              border ${notification.type === 'success'
                ? 'bg-[#C8FF00] text-black border-[#A0CC00]'
                : notification.type === 'error'
                ? 'bg-[#FF3366] text-white border-[#CC2952]'
                : 'bg-[#1A1A1A] text-white border-[#333]'}
            `}>
              <span>{notification.type === 'success' ? '✓' : notification.type === 'error' ? '✗' : 'ℹ'}</span>
              {notification.message}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
