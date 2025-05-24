// store/usePersistRedux.ts
'use client';

import { useEffect } from 'react';
import { store } from './index';

export const usePersistRedux = () => {
  useEffect(() => {
    const saveState = () => {
      try {
        const state = store.getState();
        console.log('Saving state:', state);
        localStorage.setItem('piAuth', JSON.stringify(state.piAuth));
      } catch (err) {
        console.error('Failed to save state:', err);
      }
    };

    const unsubscribe = store.subscribe(saveState);
    return () => unsubscribe();
  }, []);
};
