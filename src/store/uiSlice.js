import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isWriteModalOpen: false,
    searchTerm: '',
    activeCategory: 'All',
    sortBy: 'newest',
  },
  reducers: {
    openWriteModal: (state) => {
      state.isWriteModalOpen = true;
    },
    closeWriteModal: (state) => {
      state.isWriteModalOpen = false;
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.searchTerm = '';
      state.activeCategory = 'All';
      state.sortBy = 'newest';
    },
  },
});

export const {
  openWriteModal,
  closeWriteModal,
  setSearchTerm,
  setActiveCategory,
  setSortBy,
  resetFilters,
} = uiSlice.actions;

export default uiSlice.reducer;
