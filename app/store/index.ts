/* eslint-disable @typescript-eslint/no-explicit-any */
// store/index.ts
import { configureStore } from '@reduxjs/toolkit';
import piAuthReducer from './piAuthSlice';

const loadState = () => {
  try {
    if (typeof window === 'undefined') return undefined; // ✅ SSR guard

    const serializedState = localStorage.getItem('piAuth');
    if (!serializedState) return undefined;
    return { piAuth: JSON.parse(serializedState) };
  } catch (e) {
    console.error("Error loading state:", e);
    return undefined;
  }
};


const saveState = (state: any) => {
  try {
    if (typeof window === 'undefined') return undefined; // ✅ SSR guard

    const serializedState = JSON.stringify(state.piAuth);
    localStorage.setItem('piAuth', serializedState);
  } catch {}
};

export const store = configureStore({
  reducer: {
    piAuth: piAuthReducer,
  },
  preloadedState: loadState(), // ✅ Load on init
});

store.subscribe(() => {
  saveState(store.getState()); // ✅ Save on change
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
