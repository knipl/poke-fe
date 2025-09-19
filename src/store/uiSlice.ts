import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  showOnlyCaught: boolean;
}

const initialState: UIState = {
  showOnlyCaught: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setShowOnlyCaught(state, action: PayloadAction<boolean>) {
      state.showOnlyCaught = action.payload;
    },
    resetUIState() {
      return initialState;
    },
  },
});

export const { setShowOnlyCaught, resetUIState } = uiSlice.actions;
export default uiSlice.reducer;
