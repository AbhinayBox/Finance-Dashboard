import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectModalOpen, selectEditingTransaction, closeModal, showNotification } from '../../store/slices/uiSlice';
import { addTransaction, updateTransaction } from '../../store/slices/transactionsSlice';
import { CATEGORIES } from '../../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';

const EMPTY_FORM = {
  description: '',
  amount: '',
  category: 'food',
  type: 'expense',
  date: new Date().toISOString().slice(0, 10),
  status: 'completed',
};

export default function TransactionModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectModalOpen);
  const editing = useSelector(selectEditingTransaction);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editing) {
      setForm({
        ...editing,
        date: new Date(editing.date).toISOString().slice(0, 10),
        amount: editing.amount.toString(),
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editing, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.description.trim()) e.description = 'Description required';
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0)
      e.amount = 'Valid amount required';
    if (!form.date) e.date = 'Date required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const txn = {
      ...form,
      id: editing?.id || uuidv4(),
      amount: Number(form.amount),
      date: new Date(form.date).toISOString(),
    };
    if (editing) {
      dispatch(updateTransaction(txn));
      dispatch(showNotification({ type: 'success', message: 'Transaction updated' }));
    } else {
      dispatch(addTransaction(txn));
      dispatch(showNotification({ type: 'success', message: 'Transaction added' }));
    }
    dispatch(closeModal());
  };

  const inputClass = (field) => `
    w-full bg-[#111] border ${errors[field] ? 'border-[#FF3366]' : 'border-[#222] focus:border-[#C8FF00]'}
    outline-none px-3 py-2.5 font-mono text-[11px] tracking-[1px] text-white
    placeholder-[#333] transition-colors
  `;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => dispatch(closeModal())}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-md bg-[#0F0F0F] border border-[#222] z-10"
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[#1A1A1A]">
              <div>
                <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">
                  {editing ? 'EDITING' : 'NEW ENTRY'}
                </div>
                <div className="font-display text-xl tracking-wider text-white">
                  {editing ? 'EDIT TRANSACTION' : 'ADD TRANSACTION'}
                </div>
              </div>
              <button
                onClick={() => dispatch(closeModal())}
                className="w-8 h-8 flex items-center justify-center text-[#555] hover:text-white border border-[#222] hover:border-[#444] transition-all font-mono"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              {/* Type Toggle */}
              <div>
                <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">TYPE</label>
                <div className="grid grid-cols-2 gap-2">
                  {['income', 'expense'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, type: t }))}
                      className={`py-2.5 font-mono text-[10px] tracking-[3px] border transition-all
                        ${form.type === t
                          ? t === 'income'
                            ? 'bg-[#00FFD1] text-black border-[#00FFD1]'
                            : 'bg-[#FF3366] text-white border-[#FF3366]'
                          : 'border-[#222] text-[#555] hover:border-[#444]'}`}
                    >
                      {t === 'income' ? '↑ INCOME' : '↓ EXPENSE'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">DESCRIPTION</label>
                <input
                  type="text"
                  placeholder="e.g. Monthly Salary"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  className={inputClass('description')}
                />
                {errors.description && (
                  <div className="font-mono text-[9px] text-[#FF3366] mt-1">{errors.description}</div>
                )}
              </div>

              {/* Amount + Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">AMOUNT (₹)</label>
                  <input
                    type="number"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                    className={inputClass('amount')}
                    min="0"
                  />
                  {errors.amount && (
                    <div className="font-mono text-[9px] text-[#FF3366] mt-1">{errors.amount}</div>
                  )}
                </div>
                <div>
                  <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">DATE</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className={inputClass('date')}
                  />
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">CATEGORY</label>
                <div className="grid grid-cols-4 gap-1.5 max-h-36 overflow-y-auto">
                  {CATEGORIES.filter((c) =>
                    form.type === 'income'
                      ? ['salary', 'freelance', 'investment', 'other'].includes(c.id)
                      : !['salary', 'freelance', 'investment'].includes(c.id)
                  ).map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setForm((f) => ({ ...f, category: c.id }))}
                      className={`p-2 flex flex-col items-center gap-1 border text-center transition-all
                        ${form.category === c.id
                          ? 'border-[#C8FF00] bg-[#C8FF00]/10'
                          : 'border-[#1A1A1A] hover:border-[#333]'}`}
                    >
                      <span className="text-base">{c.icon}</span>
                      <span
                        className="font-mono text-[7px] tracking-[1px] leading-none"
                        style={{ color: form.category === c.id ? '#C8FF00' : '#555' }}
                      >
                        {c.label.slice(0, 8).toUpperCase()}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div>
                <label className="font-mono text-[9px] tracking-[3px] text-[#555] block mb-2">STATUS</label>
                <div className="grid grid-cols-2 gap-2">
                  {['completed', 'pending'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setForm((f) => ({ ...f, status: s }))}
                      className={`py-2 font-mono text-[9px] tracking-[2px] border transition-all
                        ${form.status === s
                          ? s === 'completed'
                            ? 'border-[#00FFD1]/50 text-[#00FFD1] bg-[#00FFD1]/10'
                            : 'border-[#FFB800]/50 text-[#FFB800] bg-[#FFB800]/10'
                          : 'border-[#222] text-[#555] hover:border-[#333]'}`}
                    >
                      {s === 'completed' ? '● COMPLETED' : '○ PENDING'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex gap-3 p-5 border-t border-[#1A1A1A]">
              <button
                onClick={() => dispatch(closeModal())}
                className="flex-1 py-3 font-mono text-[10px] tracking-[3px] border border-[#222] text-[#555] hover:border-[#444] hover:text-[#888] transition-all"
              >
                CANCEL
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 font-mono text-[10px] tracking-[3px] bg-[#C8FF00] text-black hover:bg-[#D4FF33] transition-all font-medium"
              >
                {editing ? 'UPDATE' : 'ADD TRANSACTION'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
