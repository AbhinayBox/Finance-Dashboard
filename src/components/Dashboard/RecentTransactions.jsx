import React from 'react';
import { useDispatch } from 'react-redux';
import { setActiveTab } from '../../store/slices/uiSlice';
import { getCategoryById } from '../../data/mockData';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { motion } from 'framer-motion';

export default function RecentTransactions({ transactions }) {
  const dispatch = useDispatch();

  return (
    <div className="neo-card p-5">
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">ACTIVITY</div>
          <div className="font-display text-lg tracking-wider text-white">RECENT TRANSACTIONS</div>
        </div>
        <button
          onClick={() => dispatch(setActiveTab('transactions'))}
          className="font-mono text-[9px] tracking-[2px] text-[#C8FF00] hover:text-white border border-[#C8FF00]/30 hover:border-[#C8FF00] px-3 py-1.5 transition-all"
        >
          VIEW ALL →
        </button>
      </div>

      {transactions.length === 0 ? (
        <div className="py-12 text-center">
          <div className="font-mono text-[#333] text-sm">NO TRANSACTIONS</div>
        </div>
      ) : (
        <div className="space-y-1">
          {/* Header */}
          <div className="grid grid-cols-12 gap-3 px-3 py-2 font-mono text-[9px] tracking-[2px] text-[#444]">
            <div className="col-span-5">DESCRIPTION</div>
            <div className="col-span-2 hidden md:block">CATEGORY</div>
            <div className="col-span-2 hidden sm:block">DATE</div>
            <div className="col-span-3 md:col-span-3 text-right">AMOUNT</div>
          </div>

          {transactions.map((t, i) => {
            const cat = getCategoryById(t.category);
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="grid grid-cols-12 gap-3 px-3 py-3 border border-transparent hover:border-[#222] hover:bg-[#111] transition-all group"
              >
                {/* Description */}
                <div className="col-span-5 flex items-center gap-3 min-w-0">
                  <div
                    className="w-7 h-7 flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: cat.color + '20', border: `1px solid ${cat.color}33` }}
                  >
                    {cat.icon}
                  </div>
                  <span className="font-body text-sm text-[#CCC] group-hover:text-white truncate transition-colors">
                    {t.description}
                  </span>
                </div>

                {/* Category */}
                <div className="col-span-2 hidden md:flex items-center">
                  <span
                    className="font-mono text-[9px] tracking-[1px] px-2 py-1"
                    style={{ color: cat.color, background: cat.color + '15' }}
                  >
                    {cat.label.toUpperCase().slice(0, 8)}
                  </span>
                </div>

                {/* Date */}
                <div className="col-span-2 hidden sm:flex items-center">
                  <span className="font-mono text-[10px] text-[#555]">
                    {formatDate(t.date, 'short')}
                  </span>
                </div>

                {/* Amount */}
                <div className="col-span-7 sm:col-span-3 flex items-center justify-end gap-2">
                  {t.status === 'pending' && (
                    <span className="font-mono text-[8px] tracking-[1px] text-[#FFB800] border border-[#FFB800]/30 px-1.5 py-0.5">
                      PENDING
                    </span>
                  )}
                  <span
                    className="font-mono text-sm font-medium"
                    style={{ color: t.type === 'income' ? '#00FFD1' : '#FF3366' }}
                  >
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, true)}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
