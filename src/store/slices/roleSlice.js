import { createSlice } from '@reduxjs/toolkit';

const ROLES = {
  admin: {
    id: 'admin',
    label: 'Admin',
    color: '#C8FF00',
    permissions: ['view', 'add', 'edit', 'delete', 'export'],
    description: 'Full access — add, edit, delete transactions',
  },
  viewer: {
    id: 'viewer',
    label: 'Viewer',
    color: '#00FFD1',
    permissions: ['view', 'export'],
    description: 'Read-only access — view and export data',
  },
  analyst: {
    id: 'analyst',
    label: 'Analyst',
    color: '#FFB800',
    permissions: ['view', 'export', 'add'],
    description: 'Can view, add transactions and export reports',
  },
};

const initialState = {
  currentRole: 'admin',
  roles: ROLES,
};

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRole: (state, action) => {
      if (ROLES[action.payload]) {
        state.currentRole = action.payload;
      }
    },
  },
});

export const { setRole } = roleSlice.actions;

export const selectCurrentRole = (state) => state.role.currentRole;
export const selectRoleData = (state) => state.role.roles[state.role.currentRole];
export const selectAllRoles = (state) => state.role.roles;
export const selectHasPermission = (permission) => (state) =>
  state.role.roles[state.role.currentRole]?.permissions.includes(permission);

export default roleSlice.reducer;
