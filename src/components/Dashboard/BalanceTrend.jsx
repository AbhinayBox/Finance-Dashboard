import React, { useState } from 'react';
import {
  ComposedChart, Area, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, ReferenceLine,
} from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-[#111] border border-[#2A2A2A] p-3 font-mono text-xs min-w-[160px]">
      <div className="text-[#888] tracking-widest text-[9px] mb-2">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex justify-between gap-4 mb-1">
          <span style={{ color: p.color }}>{p.name.toUpperCase()}</span>
          <span className="text-white">{formatCurrency(p.value)}</span>
        </div>
      ))}
    </div>
  );
};

const VIEWS = ['ALL', 'INCOME', 'EXPENSE', 'BALANCE'];

export default function BalanceTrend({ data, darkMode }) {
  const [view, setView] = useState('ALL');

  const textColor = darkMode ? '#555' : '#888';
  const gridColor = darkMode ? '#1A1A1A' : '#E5E5E5';

  return (
    <div className="neo-card p-5 h-full min-h-[340px]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">VISUALIZATION</div>
          <div className="font-display text-lg tracking-wider text-white">BALANCE TREND</div>
        </div>
        <div className="flex gap-1">
          {VIEWS.map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`font-mono text-[9px] tracking-[2px] px-3 py-1.5 border transition-all
                ${view === v
                  ? 'bg-[#C8FF00] text-black border-[#C8FF00]'
                  : 'border-[#222] text-[#555] hover:border-[#444] hover:text-[#888]'
                }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={260}>
        <ComposedChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00FFD1" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00FFD1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C8FF00" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#C8FF00" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fill: textColor, fontFamily: 'JetBrains Mono', fontSize: 10 }}
            axisLine={{ stroke: gridColor }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: textColor, fontFamily: 'JetBrains Mono', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}K`}
            width={55}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontFamily: 'DM Sans', fontSize: 12, color: textColor, paddingTop: 8 }}
          />
          <ReferenceLine y={0} stroke="#333" />

          {(view === 'ALL' || view === 'INCOME') && (
            <Bar dataKey="income" name="Income" fill="#00FFD1" fillOpacity={0.7} radius={[2, 2, 0, 0]} maxBarSize={24} />
          )}
          {(view === 'ALL' || view === 'EXPENSE') && (
            <Bar dataKey="expense" name="Expense" fill="#FF3366" fillOpacity={0.7} radius={[2, 2, 0, 0]} maxBarSize={24} />
          )}
          {(view === 'ALL' || view === 'BALANCE') && (
            <Area
              type="monotone"
              dataKey="balance"
              name="Balance"
              stroke="#C8FF00"
              strokeWidth={2}
              fill="url(#balanceGrad)"
              dot={{ fill: '#C8FF00', r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#C8FF00' }}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
