import React, { useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#111] border border-[#2A2A2A] p-3 font-mono text-xs">
      <div className="flex items-center gap-2 mb-1">
        <span>{d.icon}</span>
        <span style={{ color: d.color }}>{d.label}</span>
      </div>
      <div className="text-white">{formatCurrency(d.value)}</div>
    </div>
  );
};

export default function CategoryPie({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const total = data.reduce((s, d) => s + d.value, 0);
  const top5 = data.slice(0, 6);

  return (
    <div className="neo-card p-5 h-full min-h-[340px]">
      <div className="mb-5">
        <div className="font-mono text-[9px] tracking-[3px] text-[#555] mb-1">BREAKDOWN</div>
        <div className="font-display text-lg tracking-wider text-white">SPENDING CATEGORIES</div>
      </div>

      {/* Donut Chart */}
      <div className="flex flex-col items-center">
        <div className="relative w-full h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={top5}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={72}
                paddingAngle={3}
                dataKey="value"
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                stroke="none"
              >
                {top5.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    opacity={activeIndex === null || activeIndex === index ? 1 : 0.3}
                    style={{ cursor: 'pointer', transition: 'opacity 0.2s' }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {activeIndex !== null ? (
              <>
                <div className="font-mono text-[9px] text-[#666]">
                  {top5[activeIndex]?.icon}
                </div>
                <div className="font-display text-sm tracking-wider" style={{ color: top5[activeIndex]?.color }}>
                  {((top5[activeIndex]?.value / total) * 100).toFixed(0)}%
                </div>
              </>
            ) : (
              <>
                <div className="font-mono text-[9px] text-[#555] tracking-widest">EXPENSES</div>
                <div className="font-display text-base tracking-wider text-[#C8FF00]">
                  {formatCurrency(total, true)}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Legend */}
        <div className="w-full mt-3 space-y-1.5">
          {top5.map((item, i) => (
            <div
              key={item.id}
              className="flex items-center justify-between cursor-default"
              onMouseEnter={() => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 flex-shrink-0"
                  style={{ background: item.color }}
                />
                <span className="font-mono text-[10px] text-[#666] truncate max-w-[110px]">
                  {item.label.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="h-1 rounded-full opacity-40"
                  style={{
                    background: item.color,
                    width: `${(item.value / total * 60).toFixed(0)}px`,
                    minWidth: 4,
                  }}
                />
                <span className="font-mono text-[10px] text-white w-14 text-right">
                  {formatCurrency(item.value, true)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
