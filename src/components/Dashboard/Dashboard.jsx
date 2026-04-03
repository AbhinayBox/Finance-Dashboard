import React from 'react';
import { useSelector } from 'react-redux';
import { selectAllTransactions, selectSummary } from '../../store/slices/transactionsSlice';
import { selectDarkMode } from '../../store/slices/uiSlice';
import { getMonthlyData, getCategoryBreakdown } from '../../data/mockData';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import SummaryCards from './SummaryCards';
import BalanceTrend from './BalanceTrend';
import CategoryPie from './CategoryPie';
import RecentTransactions from './RecentTransactions';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const transactions = useSelector(selectAllTransactions);
  const summary = useSelector(selectSummary);
  const darkMode = useSelector(selectDarkMode);
  const monthly = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);

  const lastMonth = monthly[monthly.length - 1];
  const prevMonth = monthly[monthly.length - 2];
  const expenseChange = prevMonth && prevMonth.expense > 0
    ? ((lastMonth?.expense - prevMonth.expense) / prevMonth.expense) * 100
    : 0;

  return (
    <div className="space-y-5 max-w-[1400px] mx-auto">
      {/* Summary Cards */}
      <SummaryCards summary={summary} monthly={monthly} />

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Balance Trend - takes 2 cols */}
        <motion.div
          className="xl:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <BalanceTrend data={monthly} darkMode={darkMode} />
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <CategoryPie data={categoryData} darkMode={darkMode} />
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <RecentTransactions transactions={transactions.slice(0, 8)} />
      </motion.div>
    </div>
  );
}
