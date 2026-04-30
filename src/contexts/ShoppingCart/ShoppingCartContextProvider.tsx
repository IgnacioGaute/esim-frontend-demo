'use client';
import React from 'react';
import { Bundle } from '~/types/bundle';
import { BundleCart, ShoppingCartContext, initialState } from '.';

const ShoppingCartContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [isCartOpen, setIsCartOpen] = React.useState<boolean>(initialState.isCartOpen);
  const [bundles, setBundles] = React.useState<BundleCart[]>(initialState.bundles);
  const [selectedBundle, setSelectedBundle] = React.useState<Bundle | null>(
    initialState.selectedBundle
  );
  const [bundleQuantity, setBundleQuantity] = React.useState<number>(initialState.bundleQuantity);
  const [isCheckoutLoading, setIsCheckoutLoading] = React.useState<boolean>(
    initialState.isCheckoutLoading
  );

  const [isPlanActionsOnView, setIsPlanActionsOnView] = React.useState<boolean>(
    initialState.isPlanActionsOnView
  );

  const [isCartEmailModalOpen, setIsCartEmailModalOpen] = React.useState<boolean>(
    initialState.isCartOpen
  );

  return (
    <ShoppingCartContext.Provider
      value={{
        isCartOpen,
        dispatchIsCartOpen: setIsCartOpen,
        bundles,
        dispatchBundles: setBundles,
        selectedBundle,
        dispatchSelectedBundle: setSelectedBundle,
        bundleQuantity,
        dispatchBundleQuantity: setBundleQuantity,
        isCheckoutLoading,
        dispatchIsCheckoutLoading: setIsCheckoutLoading,
        isPlanActionsOnView,
        dispatchIsPlanActionsOnView: setIsPlanActionsOnView,
        isCartEmailModalOpen,
        dispatchIsCartEmailModalOpen: setIsCartEmailModalOpen,
      }}
    >
      {children}
    </ShoppingCartContext.Provider>
  );
};

export default ShoppingCartContextProvider;
