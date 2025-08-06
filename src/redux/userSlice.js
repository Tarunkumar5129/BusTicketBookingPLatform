import { createSlice } from '@reduxjs/toolkit';

const savedUser = JSON.parse(localStorage.getItem('currentUser'));

const userSlice = createSlice({
  name: 'user',
  initialState: {
    currentUser: savedUser || null,
  },
  reducers: {
    login: (state, action) => {
      state.currentUser = action.payload;
      localStorage.setItem('currentUser', JSON.stringify(action.payload)); 
    },
    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem('currentUser'); 
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
