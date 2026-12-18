import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { toast: null },
  reducers: {
    showToast(state, action) {
      state.toast = { text: action.payload, id: Date.now() };
    },
    hideToast(state) {
      state.toast = null;
    },
  },
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;
