import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { LoginFailure } from "./actions";

interface LoginState {
  failure: LoginFailure | null;
}

const initialState: LoginState = { failure: null };

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    clearFailure(state) {
      state.failure = null;
    },
    submissionFailed(state, action: PayloadAction<LoginFailure>) {
      state.failure = action.payload;
    },
  },
});

export const { clearFailure, submissionFailed } = loginSlice.actions;
export const loginReducer = loginSlice.reducer;
