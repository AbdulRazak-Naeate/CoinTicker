'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../../../store';

interface ReduxProviderProps {
  children: React.ReactNode;
}

export function ReduxProvider({ children }: ReduxProviderProps) {

  //usePersistRedux(); 
  return <Provider store={store}>{children}</Provider>;
}
