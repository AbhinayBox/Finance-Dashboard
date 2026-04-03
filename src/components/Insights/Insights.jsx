import React from 'react';
import { useSelector } from 'react-redux';
import { selectAllTransactions } from '../../store/slices/transactionsSlice';
import { getMonthlyData, getCategoryBreakdown, getInsights } from '../../data/mockData';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111] border border-[#2A2A2A] p-3 font-mono text-xs">
      <div className="text-[#888] tracking-widest text-[9px] mb-2">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4">
          <span style={{ color: p.color }}>{p.name.toUpperCase()}</span>
          <span className="text-white">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

function InsightCard({ title, value, sub, accent, icon, delay, trend }) {
  return (
    <motion.div
      className="neo-card p-5 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <div className="absolute top-0 right-0 w-20 h-20 opacity-10"
        style={{ background: `radial-gradient(circle at top right, ${accent}, transparent 70%)` }} />
      <div className="flex items-start justify-between mb-4">
        <span className="font-mono text-[9px] tracking-[3px] text-[#555]">{title}</span>
        <span className="text-xl">{icon}</span>
      </div>
      <div className="font-display text-2xl tracking-wider mb-1" style={{ color: accent }}>{value}</div>
      <div className="font-mono text-[10px] text-[#555]">{sub}</div>
      {trend !== undefined && (
        <div className={`mt-2 font-mono text-[10px] font-medium ${trend >= 0 ? 'text-[#FF3366]' : 'text-[#00FFD1]'}`}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend).toFixed(1)}% vs last month
        </div>
      )}
      <div className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: accent }} />
    </motion.div>
  );
}

export default function Insights() {
  const transactions = useSelector(selectAllTransactions);
  const monthly = getMonthlyData(transactions);
  const categoryData = getCategoryBreakdown(transactions);
  const insights = getInsights(transactions);

  // Monthly comparison data
  const last3Months = monthly.slice(-3);

  // Radar chart data — normalize category spending
  const topCategories = categoryData.slice(0, 6);
  const maxVal = topCategories[0]?.value || 1;
  const radarData = topCategories.map((c) => ({
    subject: c.label.slice(0, 8),
    value: Math.round((c.value / maxVal) * 100),
    fullMark: 100,
  }));

  // Month over month comparison
  const momData = monthly.slice(-6).map((m, i, arr) => {
    const prev = arr[i - 1];
    return {
      ...m,
      incomeChange: prev ? ((m.income - prev.income) / prev.income * 100) : 0,
      expenseChange: prev ? ((m.expense - prev.expense) / prev.expense * 100) : 0,
    };
  });

  return (
    <div className="space-y-5 max-w-[1400px] mx-auto">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <InsightCard
          title="TOP SPEND CATEGORY"
          value={insights.topSpend?.icon + ' ' + (insights.topSpend?.label || 'N/A')}
          sub={formatCurrency(insights.topSpend?.value || 0) + ' total spent'}
          accent="#FF3366"
          icon="🔥"
          delay={0}
        />
        <InsightCard
          title="SAVINGS RATE"
          value={`${insights.savingsRate.toFixed(1)}%`}
          sub={insights.savingsRate > 30 ? 'Excellent savings habit' : insights.savingsRate > 15 ? 'Good, keep it up' : 'Room to improve'}
          accent="#C8FF00"
          icon="💰"
          delay={0.1}
        />
        <InsightCard
          title="THIS MONTH EXPENSES"
          value={formatCurrency(insights.currentMonthExpense, true)}
          sub={`Avg: ${formatCurrency(insights.avgMonthlyExpense, true)}/month`}
          accent="#FFB800"
          icon="📊"
          delay={0.2}
          trend={insights.expenseChange}
        />
        <InsightCard
          title="INCOME CHANGE"
          value={formatPercent(insights.incomeChange)}
          sub={`This: ${formatCurrency(insights.currentMonthIncome, true)}`}
          accent="#00FFD1"
          icon="📈"
          delay={0.3}
          trend={-insights.incomeChange}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Monthly Comparison */}
        <motion.div
          className="neo-card p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="mb-5">
            <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">ANALYSIS</div>
            <div className="font-display text-lg tracking-wider text-white">MONTHLY COMPARISON</div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={last3Months} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid stroke="#1A1A1A" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="label" tick={{ fill: '#555', fontFamily: 'JetBrains Mono', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#555', fontFamily: 'JetBrains Mono', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`} width={50} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="income" name="Income" fill="#00FFD1" fillOpacity={0.8} radius={[2, 2, 0, 0]} maxBarSize={32} />
              <Bar dataKey="expense" name="Expense" fill="#FF3366" fillOpacity={0.8} radius={[2, 2, 0, 0]} maxBarSize={32} />
              <Bar dataKey="balance" name="Balance" fill="#C8FF00" fillOpacity={0.8} radius={[2, 2, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Spending Radar */}
        <motion.div
          className="neo-card p-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="mb-5">
            <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">PATTERN</div>
            <div className="font-display text-lg tracking-wider text-white">SPENDING RADAR</div>
          </div>
          {radarData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1A1A1A" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#555', fontFamily: 'JetBrains Mono', fontSize: 10 }} />
                <Radar
                  name="Spending"
                  dataKey="value"
                  stroke="#C8FF00"
                  fill="#C8FF00"
                  fillOpacity={0.15}
                  strokeWidth={1.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[240px] flex items-center justify-center font-mono text-[#333] text-sm">NO DATA</div>
          )}
        </motion.div>
      </div>

      {/* Category Breakdown Table */}
      <motion.div
        className="neo-card p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div className="mb-5">
          <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">DETAIL</div>
          <div className="font-display text-lg tracking-wider text-white">CATEGORY BREAKDOWN</div>
        </div>

        {categoryData.length === 0 ? (
          <div className="py-12 text-center font-mono text-[#333] text-sm">NO EXPENSE DATA</div>
        ) : (
          <div className="space-y-2">
            {categoryData.map((cat, i) => {
              const total = categoryData.reduce((s, c) => s + c.value, 0);
              const pct = total > 0 ? (cat.value / total * 100) : 0;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.05 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-8 text-center text-base">{cat.icon}</div>
                  <div className="w-28 font-mono text-[10px] text-[#666] tracking-[1px] truncate">
                    {cat.label.toUpperCase()}
                  </div>
                  <div className="flex-1 relative h-5 bg-[#111] overflow-hidden">
                    <motion.div
                      className="absolute inset-y-0 left-0"
                      style={{ background: cat.color + '40', borderRight: `2px solid ${cat.color}` }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.8 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                    />
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 font-mono text-[9px] text-[#555]">
                      {pct.toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-24 text-right font-mono text-sm font-medium" style={{ color: cat.color }}>
                    {formatCurrency(cat.value, true)}
                  </div>
                  <div className="w-12 text-right font-mono text-[9px] text-[#444]">
                    #{i + 1}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* MoM Trend Table */}
      <motion.div
        className="neo-card p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="mb-5">
          <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">TRENDS</div>
          <div className="font-display text-lg tracking-wider text-white">MONTH OVER MONTH</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[500px]">
            <thead>
              <tr className="border-b border-[#1A1A1A]">
                {['MONTH', 'INCOME', 'EXPENSE', 'BALANCE', 'SAVINGS RATE', 'EXP CHANGE'].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-mono text-[9px] tracking-[2px] text-[#444]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {momData.map((m, i) => (
                <tr
                  key={m.key}
                  className="border-b border-[#111] hover:bg-[#111] transition-colors"
                >
                  <td className="px-3 py-3 font-mono text-[11px] text-[#888]">{m.label}</td>
                  <td className="px-3 py-3 font-mono text-[11px] text-[#00FFD1]">{formatCurrency(m.income, true)}</td>
                  <td className="px-3 py-3 font-mono text-[11px] text-[#FF3366]">{formatCurrency(m.expense, true)}</td>
                  <td className="px-3 py-3 font-mono text-[11px]" style={{ color: m.balance >= 0 ? '#C8FF00' : '#FF3366' }}>
                    {formatCurrency(m.balance, true)}
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px] text-[#888]">
                    {m.income > 0 ? ((m.balance / m.income) * 100).toFixed(1) : 0}%
                  </td>
                  <td className="px-3 py-3 font-mono text-[11px]">
                    {i === 0 ? (
                      <span className="text-[#444]">—</span>
                    ) : (
                      <span style={{ color: m.expenseChange <= 0 ? '#00FFD1' : '#FF3366' }}>
                        {m.expenseChange >= 0 ? '↑' : '↓'} {Math.abs(m.expenseChange).toFixed(1)}%
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
