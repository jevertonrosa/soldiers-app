import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Booking, Status } from "./booking";

const initialState: Booking[] = [];

const panelSlice = createSlice({
  name: "agenda",
  initialState,
  reducers: {
    addBooking(state, action: PayloadAction<Booking>) {
      state.push(action.payload);
    },
    setBookingStatus(state, action: PayloadAction<{ id: string; status: Status }>) {
      const booking = state.find(({ id }) => id === action.payload.id);
      if (booking?.status === "scheduled") booking.status = action.payload.status;
    },
  },
});

export const { addBooking, setBookingStatus } = panelSlice.actions;
export const bookingsReducer = panelSlice.reducer;
