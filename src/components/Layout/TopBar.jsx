import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleDarkMode, selectDarkMode, setActiveTab, selectActiveTab, toggleSidebar, openModal } from '../../store/slices/uiSlice';
import { selectAllRoles, selectCurrentRole, selectRoleData, setRole } from '../../store/slices/roleSlice';
import { selectHasPermission } from '../../store/slices/roleSlice';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Tooltip from '@mui/material/Tooltip';
import { formatDate } from '../../utils/formatters';

const TAB_LABELS = {
  dashboard: 'FINANCIAL OVERVIEW',
  transactions: 'TRANSACTION LEDGER',
  insights: 'MARKET INSIGHTS',
};

export default function TopBar() {
  const dispatch = useDispatch();
  const darkMode = useSelector(selectDarkMode);
  const activeTab = useSelector(selectActiveTab);
  const roles = useSelector(selectAllRoles);
  const currentRole = useSelector(selectCurrentRole);
  const roleData = useSelector(selectRoleData);
  const canAdd = useSelector(selectHasPermission('add'));

  return (
    <header className={`
      border-b flex items-center justify-between px-4 md:px-6 h-14 shrink-0 relative
      ${darkMode ? 'border-[#1A1A1A] bg-[#0A0A0A]' : 'border-[#E0E0E0] bg-white'}
    `}>
      {/* Left: Mobile menu + Page title */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="md:hidden text-[#666] hover:text-white p-1"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect y="0" width="18" height="2" fill="currentColor"/>
            <rect y="7" width="14" height="2" fill="currentColor"/>
            <rect y="14" width="18" height="2" fill="currentColor"/>
          </svg>
        </button>

        <div>
          <h1 className="font-display tracking-[3px] text-sm md:text-base text-[#C8FF00]">
            {TAB_LABELS[activeTab]}
          </h1>
          <div className="font-mono text-[9px] text-[#444] tracking-[2px] hidden md:block">
            {formatDate(new Date().toISOString(), 'long').toUpperCase()}
          </div>
        </div>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Add Transaction (admin/analyst only) */}
        {canAdd && (
          <Tooltip title="Add Transaction" placement="bottom">
            <button
              onClick={() => dispatch(openModal(null))}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#C8FF00] text-black font-mono text-[10px] tracking-[2px] hover:bg-[#D4FF33] transition-colors"
            >
              <span>+</span>
              <span className="hidden md:inline">ADD TXN</span>
            </button>
          </Tooltip>
        )}

        {/* Role Switcher */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-[#444] tracking-[2px] hidden lg:block">ROLE:</span>
          <Select
            value={currentRole}
            onChange={(e) => dispatch(setRole(e.target.value))}
            size="small"
            variant="outlined"
            sx={{
              height: 30,
              minWidth: 110,
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 10,
              letterSpacing: '2px',
              color: roleData?.color,
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: roleData?.color + '55',
                borderRadius: 0,
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: roleData?.color,
              },
              '& .MuiSvgIcon-root': { color: roleData?.color },
              background: 'transparent',
              '& .MuiSelect-select': { py: '4px', pl: '8px' },
            }}
            MenuProps={{
              PaperProps: {
                sx: {
                  background: '#111',
                  border: '1px solid #222',
                  borderRadius: 0,
                  '& .MuiMenuItem-root': {
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: 11,
                    letterSpacing: '1px',
                    '&:hover': { background: '#1A1A1A' },
                    '&.Mui-selected': { background: '#C8FF0015' },
                  },
                },
              },
            }}
          >
            {Object.values(roles).map((r) => (
              <MenuItem key={r.id} value={r.id} sx={{ color: r.color }}>
                {r.label.toUpperCase()}
              </MenuItem>
            ))}
          </Select>
        </div>

        {/* Dark Mode Toggle */}
        <Tooltip title={darkMode ? 'Light Mode' : 'Dark Mode'} placement="bottom">
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className={`
              w-8 h-8 flex items-center justify-center text-sm border transition-all
              ${darkMode
                ? 'border-[#333] text-[#888] hover:border-[#C8FF00] hover:text-[#C8FF00]'
                : 'border-[#DDD] text-[#666] hover:border-black hover:text-black'}
            `}
          >
            {darkMode ? '☀' : '◐'}
          </button>
        </Tooltip>
      </div>
    </header>
  );
}
