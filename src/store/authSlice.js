import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';
const TOKEN_KEY = 'icosmicdust_admin_token';

export const loginAdmin = createAsyncThunk(
  'auth/login',
  async ({ username, password }, { rejectWithValue }) => {
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { username, password });
      return res.data.token;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem(TOKEN_KEY) || null,
    isAdmin: !!localStorage.getItem(TOKEN_KEY),
    isLoginModalOpen: false,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isAdmin = false;
      localStorage.removeItem(TOKEN_KEY);
    },
    openLoginModal: (state) => {
      state.isLoginModalOpen = true;
      state.error = null;
    },
    closeLoginModal: (state) => {
      state.isLoginModalOpen = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload;
        state.isAdmin = true;
        state.isLoginModalOpen = false;
        localStorage.setItem(TOKEN_KEY, action.payload);
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, openLoginModal, closeLoginModal } = authSlice.actions;
export default authSlice.reducer;
