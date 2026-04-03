import React from 'react';
import { useSelector } from 'react-redux';
import { selectSummary } from '../../store/slices/transactionsSlice';
import { selectAllTransactions } from '../../store/slices/transactionsSlice';
import { formatCurrency } from '../../utils/formatters';

export default function Ticker() {
  const summary = useSelector(selectSummary);
  const transactions = useSelector(selectAllTransactions);
  const recentExpense = transactions.filter(t => t.type === 'expense').slice(0, 3);

  const items = [
    `NET BALANCE: ${formatCurrency(summary.balance)}`,
    `TOTAL INCOME: ${formatCurrency(summary.income)}`,
    `TOTAL EXPENSES: ${formatCurrency(summary.expense)}`,
    `SAVINGS RATE: ${summary.income > 0 ? ((summary.balance / summary.income) * 100).toFixed(1) : 0}%`,
    ...recentExpense.map(t => `${t.description.toUpperCase()}: ${formatCurrency(t.amount)}`),
    `TRANSACTIONS: ${transactions.length} RECORDS`,
  ];

  const text = items.join('   //   ');
  
  return (
    <div className="h-7 border-b border-[#1A1A1A] bg-[#111] overflow-hidden relative flex items-center">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#111] to-transparent z-10 flex items-center px-2">
        <span className="font-mono text-[8px] tracking-[3px] text-[#C8FF00]">LIVE</span>
      </div>
      <div className="ticker-wrap flex-1 ml-16">
        <div className="ticker-content font-mono text-[10px] tracking-[1px] text-[#555]">
          {text}&nbsp;&nbsp;&nbsp;//&nbsp;&nbsp;&nbsp;{text}
        </div>
      </div>
    </div>
  );
}
