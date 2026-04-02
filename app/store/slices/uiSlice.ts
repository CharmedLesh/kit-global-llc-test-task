import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Toast {
  message: string;
  type: "success" | "error";
}

interface UiState {
  toast: Toast | null;
}

const initialState: UiState = {
  toast: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    showToast(state, action: PayloadAction<Toast>) {
      state.toast = action.payload;
    },
    clearToast(state) {
      state.toast = null;
    },
  },
});

export const { showToast, clearToast } = uiSlice.actions;

export default uiSlice.reducer;
