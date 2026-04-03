import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils/formatters';

function AnimatedNumber({ value, prefix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setDisplay(end); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{formatCurrency(display)}</span>;
}

const cards = (summary, monthly) => {
  const lastMonth = monthly[monthly.length - 1];
  const prevMonth = monthly[monthly.length - 2];
  const expChange = prevMonth?.expense > 0
    ? ((lastMonth?.expense - prevMonth.expense) / prevMonth.expense * 100)
    : 0;
  const incChange = prevMonth?.income > 0
    ? ((lastMonth?.income - prevMonth.income) / prevMonth.income * 100)
    : 0;
  const savRate = summary.income > 0 ? ((summary.balance / summary.income) * 100) : 0;

  return [
    {
      id: 'balance',
      label: 'NET BALANCE',
      value: summary.balance,
      accent: '#C8FF00',
      sub: `Savings rate: ${savRate.toFixed(1)}%`,
      trend: savRate > 20 ? 'positive' : 'warning',
      icon: '◈',
      big: true,
    },
    {
      id: 'income',
      label: 'TOTAL INCOME',
      value: summary.income,
      accent: '#00FFD1',
      sub: `This month: ${formatCurrency(lastMonth?.income || 0)}`,
      trend: incChange >= 0 ? 'positive' : 'negative',
      trendVal: incChange,
      icon: '▲',
    },
    {
      id: 'expense',
      label: 'TOTAL EXPENSES',
      value: summary.expense,
      accent: '#FF3366',
      sub: `This month: ${formatCurrency(lastMonth?.expense || 0)}`,
      trend: expChange <= 0 ? 'positive' : 'negative',
      trendVal: expChange,
      icon: '▼',
    },
    {
      id: 'txn',
      label: 'AVG MONTHLY',
      value: monthly.length > 0 ? monthly.reduce((s, m) => s + m.expense, 0) / monthly.length : 0,
      accent: '#FFB800',
      sub: `Over ${monthly.length} months`,
      trend: 'neutral',
      icon: '◎',
    },
  ];
};

export default function SummaryCards({ summary, monthly }) {
  const cardData = cards(summary, monthly);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cardData.map((card, i) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4, ease: 'easeOut' }}
          className={`neo-card p-5 relative overflow-hidden group cursor-default
            ${card.big ? 'col-span-2 lg:col-span-1' : ''}
          `}
          style={{ '--card-accent': card.accent }}
        >
          {/* Corner accent */}
          <div
            className="absolute top-0 right-0 w-16 h-16 opacity-10 transition-opacity group-hover:opacity-20"
            style={{
              background: `radial-gradient(circle at top right, ${card.accent}, transparent 70%)`,
            }}
          />

          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div className="font-mono text-[9px] tracking-[3px] text-[#555]">{card.label}</div>
            <div
              className="w-7 h-7 flex items-center justify-center text-xs font-mono border"
              style={{ borderColor: card.accent + '33', color: card.accent }}
            >
              {card.icon}
            </div>
          </div>

          {/* Amount */}
          <div
            className="font-display text-2xl md:text-3xl tracking-wider mb-2 transition-colors"
            style={{ color: card.accent }}
          >
            <AnimatedNumber value={card.value} />
          </div>

          {/* Sub info */}
          <div className="flex items-center justify-between">
            <div className="font-mono text-[10px] text-[#555]">{card.sub}</div>
            {card.trendVal !== undefined && (
              <div
                className={`font-mono text-[10px] font-medium ${
                  card.trend === 'positive' ? 'text-[#00FFD1]' : 'text-[#FF3366]'
                }`}
              >
                {card.trendVal >= 0 ? '↑' : '↓'} {Math.abs(card.trendVal).toFixed(1)}%
              </div>
            )}
          </div>

          {/* Bottom border accent */}
          <div
            className="absolute bottom-0 left-0 right-0 h-[2px] opacity-60"
            style={{ background: card.accent }}
          />
        </motion.div>
      ))}
    </div>
  );
}
