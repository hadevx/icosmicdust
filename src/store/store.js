import { configureStore } from '@reduxjs/toolkit';
import postsReducer from './postsSlice';
import uiReducer from './uiSlice';
import authReducer from './authSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
    ui: uiReducer,
    auth: authReducer,
  },
});
