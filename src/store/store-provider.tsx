"use client";

import { configureStore } from "@reduxjs/toolkit";
import { useState, type ReactNode } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import { loginReducer } from "@/features/auth/login-slice";

import { bookingsReducer } from "@/features/panel/panel-slice";
import type { Booking } from "@/features/panel/booking";

function makeStore(bookings: Booking[]) {
  return configureStore({
    reducer: { login: loginReducer, bookings: bookingsReducer },
    preloadedState: { bookings },
  });
}

type AppStore = ReturnType<typeof makeStore>;

export const useAppDispatch = useDispatch.withTypes<AppStore["dispatch"]>();
export const useAppSelector = useSelector.withTypes<ReturnType<AppStore["getState"]>>();

export function StoreProvider({ children, bookings = [] }: { children: ReactNode; bookings?: Booking[] }) {
  const [store] = useState(() => makeStore(bookings));
  return <Provider store={store}>{children}</Provider>;
}
