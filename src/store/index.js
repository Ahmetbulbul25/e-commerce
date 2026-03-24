import { configureStore, createSlice } from '@reduxjs/toolkit';


const globalSlice = createSlice({
  name: 'global',
  initialState: { roles: [], user: {}, theme: 'light', language: 'en' },
  reducers: {
    setRoles: (state, action) => { state.roles = action.payload; },
    setUser: (state, action) => { state.user = action.payload; }
  }
});

export const { setRoles, setUser } = globalSlice.actions;

export const store = configureStore({
  reducer: {
    global: globalSlice.reducer,
    
  }
});