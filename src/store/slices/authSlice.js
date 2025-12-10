import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
    },
    loginUser: (state, action) => {
      const { token, user } = action.payload;
      localStorage.setItem('token', token);
      state.user = user;
      state.error = null;
    },
    logoutUser: (state) => {
      localStorage.removeItem('token');
      state.user = null;
      state.error = null;
    },
    updateUser: (state, action) => {
      state.user = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setUser, loginUser, logoutUser, updateUser, setLoading, setError, clearError } = authSlice.actions;
export default authSlice.reducer;
