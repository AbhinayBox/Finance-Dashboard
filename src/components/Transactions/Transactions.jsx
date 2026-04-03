import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilteredTransactions,
  selectFilters,
  setFilter,
  resetFilters,
  deleteTransaction,
} from '../../store/slices/transactionsSlice';
import { openModal, showNotification } from '../../store/slices/uiSlice';
import { selectHasPermission } from '../../store/slices/roleSlice';
import { CATEGORIES, getCategoryById } from '../../data/mockData';
import { formatCurrency, formatDate, downloadCSV, downloadJSON } from '../../utils/formatters';
import { motion, AnimatePresence } from 'framer-motion';
import Tooltip from '@mui/material/Tooltip';

const DATE_RANGES = [
  { value: 'all', label: 'ALL TIME' },
  { value: '7d', label: '7 DAYS' },
  { value: '30d', label: '30 DAYS' },
  { value: '90d', label: '3 MONTHS' },
  { value: '6m', label: '6 MONTHS' },
];

const SORT_OPTIONS = [
  { value: 'date', label: 'DATE' },
  { value: 'amount', label: 'AMOUNT' },
  { value: 'description', label: 'NAME' },
];

const PAGE_SIZE = 15;

export default function Transactions() {
  const dispatch = useDispatch();
  const transactions = useSelector(selectFilteredTransactions);
  const filters = useSelector(selectFilters);
  const canAdd = useSelector(selectHasPermission('add'));
  const canEdit = useSelector(selectHasPermission('edit'));
  const canDelete = useSelector(selectHasPermission('delete'));
  const canExport = useSelector(selectHasPermission('export'));
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const paginated = transactions.slice(0, page * PAGE_SIZE);
  const hasMore = transactions.length > page * PAGE_SIZE;

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDelete = (id) => {
    dispatch(deleteTransaction(id));
    dispatch(showNotification({ type: 'success', message: 'Transaction deleted' }));
    setSelected((prev) => prev.filter((x) => x !== id));
  };

  const handleBulkDelete = () => {
    selected.forEach((id) => dispatch(deleteTransaction(id)));
    dispatch(showNotification({ type: 'success', message: `${selected.length} transactions deleted` }));
    setSelected([]);
  };

  return (
    <div className="space-y-4 max-w-[1400px] mx-auto">
      {/* Toolbar */}
      <div className="neo-card p-4">
        <div className="flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#444] font-mono text-xs">⌕</span>
            <input
              type="text"
              placeholder="SEARCH TRANSACTIONS..."
              value={filters.search}
              onChange={(e) => { dispatch(setFilter({ search: e.target.value })); setPage(1); }}
              className="w-full bg-[#111] border border-[#222] focus:border-[#C8FF00] outline-none
                pl-8 pr-3 py-2 font-mono text-[11px] tracking-[1px] text-white placeholder-[#333]
                transition-colors"
            />
          </div>

          {/* Type filter */}
          <div className="flex gap-1">
            {['all', 'income', 'expense'].map((t) => (
              <button
                key={t}
                onClick={() => { dispatch(setFilter({ type: t })); setPage(1); }}
                className={`font-mono text-[9px] tracking-[2px] px-3 py-2 border transition-all
                  ${filters.type === t
                    ? t === 'income' ? 'bg-[#00FFD1] text-black border-[#00FFD1]'
                    : t === 'expense' ? 'bg-[#FF3366] text-white border-[#FF3366]'
                    : 'bg-[#C8FF00] text-black border-[#C8FF00]'
                    : 'border-[#222] text-[#555] hover:border-[#444]'}`}
              >
                {t.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Category */}
          <select
            value={filters.category}
            onChange={(e) => { dispatch(setFilter({ category: e.target.value })); setPage(1); }}
            className="bg-[#111] border border-[#222] focus:border-[#C8FF00] outline-none
              px-3 py-2 font-mono text-[10px] tracking-[1px] text-[#888] cursor-pointer"
          >
            <option value="all">ALL CATEGORIES</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.icon} {c.label.toUpperCase()}</option>
            ))}
          </select>

          {/* Date range */}
          <div className="flex gap-1">
            {DATE_RANGES.map((r) => (
              <button
                key={r.value}
                onClick={() => { dispatch(setFilter({ dateRange: r.value })); setPage(1); }}
                className={`font-mono text-[9px] tracking-[1px] px-2 py-2 border transition-all
                  ${filters.dateRange === r.value
                    ? 'bg-[#1A1A1A] text-[#C8FF00] border-[#C8FF00]/50'
                    : 'border-[#1A1A1A] text-[#444] hover:border-[#333]'}`}
              >
                {r.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-1 ml-auto">
            <span className="font-mono text-[9px] text-[#444] tracking-[2px]">SORT:</span>
            {SORT_OPTIONS.map((s) => (
              <button
                key={s.value}
                onClick={() => {
                  if (filters.sortBy === s.value) {
                    dispatch(setFilter({ sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc' }));
                  } else {
                    dispatch(setFilter({ sortBy: s.value, sortOrder: 'desc' }));
                  }
                  setPage(1);
                }}
                className={`font-mono text-[9px] tracking-[1px] px-2 py-2 border transition-all flex items-center gap-1
                  ${filters.sortBy === s.value
                    ? 'border-[#C8FF00]/50 text-[#C8FF00]'
                    : 'border-[#1A1A1A] text-[#444] hover:border-[#333]'}`}
              >
                {s.label}
                {filters.sortBy === s.value && (
                  <span>{filters.sortOrder === 'asc' ? '↑' : '↓'}</span>
                )}
              </button>
            ))}
          </div>

          {/* Reset */}
          <button
            onClick={() => { dispatch(resetFilters()); setPage(1); setSelected([]); }}
            className="font-mono text-[9px] tracking-[2px] text-[#555] hover:text-[#888] border border-[#1A1A1A] hover:border-[#333] px-3 py-2 transition-all"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Actions bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-[#444] tracking-[2px]">
            {transactions.length} RECORDS
            {selected.length > 0 && <span className="text-[#C8FF00] ml-2">· {selected.length} SELECTED</span>}
          </span>
          {selected.length > 0 && canDelete && (
            <button
              onClick={handleBulkDelete}
              className="font-mono text-[9px] tracking-[2px] text-[#FF3366] hover:text-white border border-[#FF3366]/30 hover:border-[#FF3366] px-3 py-1 transition-all"
            >
              DELETE SELECTED
            </button>
          )}
        </div>

        <div className="flex gap-2">
          {canExport && (
            <>
              <button
                onClick={() => downloadCSV(transactions)}
                className="font-mono text-[9px] tracking-[2px] text-[#555] hover:text-[#C8FF00] border border-[#1A1A1A] hover:border-[#C8FF00]/30 px-3 py-1.5 transition-all"
              >
                ↓ CSV
              </button>
              <button
                onClick={() => downloadJSON(transactions)}
                className="font-mono text-[9px] tracking-[2px] text-[#555] hover:text-[#C8FF00] border border-[#1A1A1A] hover:border-[#C8FF00]/30 px-3 py-1.5 transition-all"
              >
                ↓ JSON
              </button>
            </>
          )}
          {canAdd && (
            <button
              onClick={() => dispatch(openModal(null))}
              className="font-mono text-[9px] tracking-[2px] bg-[#C8FF00] text-black hover:bg-[#D4FF33] px-3 py-1.5 transition-all"
            >
              + ADD TRANSACTION
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="neo-card overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-3 px-5 py-3 border-b border-[#1A1A1A] bg-[#111]">
          <div className="col-span-1 flex items-center">
            <input
              type="checkbox"
              checked={selected.length === paginated.length && paginated.length > 0}
              onChange={(e) => setSelected(e.target.checked ? paginated.map((t) => t.id) : [])}
              className="accent-[#C8FF00] w-3 h-3"
            />
          </div>
          <div className="col-span-4 font-mono text-[9px] tracking-[3px] text-[#444]">DESCRIPTION</div>
          <div className="col-span-2 font-mono text-[9px] tracking-[3px] text-[#444] hidden md:block">CATEGORY</div>
          <div className="col-span-2 font-mono text-[9px] tracking-[3px] text-[#444] hidden sm:block">DATE</div>
          <div className="col-span-2 font-mono text-[9px] tracking-[3px] text-[#444]">STATUS</div>
          <div className="col-span-1 font-mono text-[9px] tracking-[3px] text-[#444] text-right">AMOUNT</div>
        </div>

        {/* Rows */}
        {paginated.length === 0 ? (
          <div className="py-20 text-center">
            <div className="font-display text-4xl text-[#1A1A1A] mb-3">NO DATA</div>
            <div className="font-mono text-[10px] text-[#333] tracking-[3px]">
              NO TRANSACTIONS MATCH YOUR FILTERS
            </div>
            <button
              onClick={() => dispatch(resetFilters())}
              className="mt-4 font-mono text-[10px] tracking-[2px] text-[#C8FF00] hover:underline"
            >
              CLEAR FILTERS
            </button>
          </div>
        ) : (
          <AnimatePresence>
            {paginated.map((t, i) => {
              const cat = getCategoryById(t.category);
              const isSelected = selected.includes(t.id);
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ delay: Math.min(i * 0.02, 0.3) }}
                  className={`grid grid-cols-12 gap-3 px-5 py-3.5 border-b border-[#111] transition-all group
                    ${isSelected ? 'bg-[#C8FF00]/5 border-l-2 border-l-[#C8FF00]' : 'hover:bg-[#111]'}
                  `}
                >
                  {/* Checkbox */}
                  <div className="col-span-1 flex items-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelect(t.id)}
                      className="accent-[#C8FF00] w-3 h-3"
                    />
                  </div>

                  {/* Description */}
                  <div className="col-span-4 flex items-center gap-3 min-w-0">
                    <div
                      className="w-7 h-7 flex items-center justify-center text-sm flex-shrink-0 text-base"
                      style={{ background: cat.color + '15' }}
                    >
                      {cat.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="font-body text-sm text-[#CCC] group-hover:text-white truncate transition-colors">
                        {t.description}
                      </div>
                      <div className="font-mono text-[9px] text-[#444] md:hidden">{cat.label}</div>
                    </div>
                  </div>

                  {/* Category */}
                  <div className="col-span-2 hidden md:flex items-center">
                    <span
                      className="font-mono text-[9px] tracking-[1px] px-2 py-0.5"
                      style={{ color: cat.color, background: cat.color + '15' }}
                    >
                      {cat.label.slice(0, 10).toUpperCase()}
                    </span>
                  </div>

                  {/* Date */}
                  <div className="col-span-2 hidden sm:flex items-center">
                    <span className="font-mono text-[10px] text-[#555]">
                      {formatDate(t.date, 'short')}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="col-span-2 flex items-center gap-1.5">
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: t.status === 'completed' ? '#00FFD1' : '#FFB800' }}
                    />
                    <span className="font-mono text-[9px] tracking-[1px] text-[#555]">
                      {t.status.toUpperCase()}
                    </span>
                  </div>

                  {/* Amount + Actions */}
                  <div className="col-span-1 flex items-center justify-end gap-2">
                    <span
                      className="font-mono text-sm font-medium"
                      style={{ color: t.type === 'income' ? '#00FFD1' : '#FF3366' }}
                    >
                      {t.type === 'income' ? '+' : '-'}
                      {formatCurrency(t.amount, true)}
                    </span>
                  </div>

                  {/* Action buttons on hover */}
                  <div className="col-span-12 hidden group-hover:flex items-center justify-end gap-2 -mt-1 pb-1">
                    {canEdit && (
                      <button
                        onClick={() => dispatch(openModal(t))}
                        className="font-mono text-[8px] tracking-[2px] text-[#C8FF00] hover:bg-[#C8FF00] hover:text-black border border-[#C8FF00]/30 px-2 py-1 transition-all"
                      >
                        EDIT
                      </button>
                    )}
                    {canDelete && (
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="font-mono text-[8px] tracking-[2px] text-[#FF3366] hover:bg-[#FF3366] hover:text-white border border-[#FF3366]/30 px-2 py-1 transition-all"
                      >
                        DELETE
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}

        {/* Load More */}
        {hasMore && (
          <div className="p-4 text-center border-t border-[#1A1A1A]">
            <button
              onClick={() => setPage((p) => p + 1)}
              className="font-mono text-[9px] tracking-[3px] text-[#555] hover:text-[#C8FF00] border border-[#222] hover:border-[#C8FF00]/30 px-6 py-2 transition-all"
            >
              LOAD MORE ({transactions.length - page * PAGE_SIZE} REMAINING)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
