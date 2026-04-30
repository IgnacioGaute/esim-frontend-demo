'use client';
import { SessionProvider } from 'next-auth/react';
import React, { Suspense } from 'react';
import ShoppingCartContextProvider from '~/contexts/ShoppingCart/ShoppingCartContextProvider';
import CustomSnackbarProvider from '../CustomSnackbarProvider';
import GoogleAnalytics from '../GoogleAnalytics';
import { TanstackProvider } from './components';

interface Props {
  children: React.ReactNode;
  session?: any;
}

const Providers: React.FC<Props> = ({ children, session }) => {
  return (
    <SessionProvider session={session}>
      <Suspense>
        <GoogleAnalytics />
      </Suspense>
      <TanstackProvider>
        <CustomSnackbarProvider>
          <ShoppingCartContextProvider>{children}</ShoppingCartContextProvider>
        </CustomSnackbarProvider>
      </TanstackProvider>
    </SessionProvider>
  );
};

export default Providers;
