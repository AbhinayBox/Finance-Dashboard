import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectActiveTab, setActiveTab, selectSidebarOpen } from '../../store/slices/uiSlice';
import { selectRoleData } from '../../store/slices/roleSlice';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'OVERVIEW', icon: '▦', shortLabel: 'HQ' },
  { id: 'transactions', label: 'TRANSACTIONS', icon: '⟁', shortLabel: 'TXN' },
  { id: 'insights', label: 'INSIGHTS', icon: '◈', shortLabel: 'INS' },
];

export default function Sidebar() {
  const activeTab = useSelector(selectActiveTab);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const roleData = useSelector(selectRoleData);
  const dispatch = useDispatch();

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-[220px] lg:w-[260px] border-r border-[#222] bg-[#0A0A0A] shrink-0 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 opacity-5 stripe-pattern pointer-events-none" />

        {/* Logo */}
        <div className="p-6 border-b border-[#1A1A1A]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#C8FF00] flex items-center justify-center">
              <span className="text-black font-display text-lg leading-none">N</span>
            </div>
            <div>
              <div className="font-display text-2xl tracking-widest text-white leading-none">NEXUS</div>
              <div className="font-mono text-[9px] text-[#C8FF00] tracking-[4px] mt-0.5">FINANCE OS</div>
            </div>
          </div>
        </div>

        {/* Role badge */}
        <div className="px-6 py-3 border-b border-[#1A1A1A]">
          <div className="flex items-center gap-2">
            <div className="status-dot" style={{ background: roleData?.color }} />
            <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: roleData?.color }}>
              {roleData?.label}
            </span>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.id}
              onClick={() => dispatch(setActiveTab(item.id))}
              className={`
                w-full flex items-center gap-4 px-6 py-4 relative group
                transition-all duration-200
                ${activeTab === item.id
                  ? 'text-black bg-[#C8FF00]'
                  : 'text-[#666] hover:text-white hover:bg-[#1A1A1A]'}
              `}
            >
              {activeTab === item.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#C8FF00]"
                  style={{ zIndex: -1 }}
                />
              )}
              <span className="text-lg w-5 text-center leading-none">{item.icon}</span>
              <div className="text-left">
                <div className="font-mono text-[10px] tracking-[3px] font-medium">{item.label}</div>
              </div>
              {activeTab === item.id && (
                <div className="ml-auto w-1 h-1 bg-black rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-6 border-t border-[#1A1A1A]">
          <div className="font-mono text-[9px] text-[#333] tracking-[2px]">
            NEXUS v1.0.0<br />
            <span className="text-[#C8FF00]">●</span> LIVE DATA
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-50 flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/70" onClick={() => dispatch(setActiveTab(activeTab))} />
            <motion.aside
              className="relative w-64 bg-[#0A0A0A] border-r border-[#222] flex flex-col"
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6 border-b border-[#1A1A1A]">
                <div className="font-display text-2xl tracking-widest text-white">NEXUS</div>
                <div className="font-mono text-[9px] text-[#C8FF00] tracking-[4px]">FINANCE OS</div>
              </div>
              <nav className="flex-1 py-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => dispatch(setActiveTab(item.id))}
                    className={`w-full flex items-center gap-4 px-6 py-4 transition-all
                      ${activeTab === item.id ? 'bg-[#C8FF00] text-black' : 'text-[#666] hover:text-white hover:bg-[#1A1A1A]'}`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-mono text-[10px] tracking-[3px]">{item.label}</span>
                  </button>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
