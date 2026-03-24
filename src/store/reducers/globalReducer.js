import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  roles: [],
  user: {},
  theme: 'light',
  language: 'tr'
};

const globalSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    setRoles: (state, action) => { state.roles = action.payload; },
    setUser: (state, action) => { state.user = action.payload; },
    setTheme: (state, action) => { state.theme = action.payload; },
    setLanguage: (state, action) => { state.language = action.payload; }
  }
});

export const { setRoles, setUser, setTheme, setLanguage } = globalSlice.actions;
export default globalSlice.reducer;