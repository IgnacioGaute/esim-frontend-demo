'use client';
import { createContext, Dispatch, SetStateAction } from 'react';
import { Bundle } from '~/types/bundle';

export interface ShoppingCart {}

export interface BundleCart extends Bundle {
  quantity: number;
}

export interface ShoppingCartInitialState {
  isCartOpen: boolean;
  dispatchIsCartOpen: Dispatch<SetStateAction<boolean>>;
  bundles: BundleCart[];
  dispatchBundles: Dispatch<SetStateAction<BundleCart[]>>;
  selectedBundle: Bundle | null;
  dispatchSelectedBundle: Dispatch<SetStateAction<Bundle | null>>;
  bundleQuantity: number;
  dispatchBundleQuantity: Dispatch<SetStateAction<number>>;
  isCheckoutLoading: boolean;
  dispatchIsCheckoutLoading: Dispatch<SetStateAction<boolean>>;
  isPlanActionsOnView: boolean;
  dispatchIsPlanActionsOnView: Dispatch<SetStateAction<boolean>>;
  isCartEmailModalOpen: boolean;
  dispatchIsCartEmailModalOpen: Dispatch<SetStateAction<boolean>>;
}

export const initialState: ShoppingCartInitialState = {
  isCartOpen: false,
  dispatchIsCartOpen: () => {},
  bundles: [],
  dispatchBundles: () => {},
  selectedBundle: null,
  dispatchSelectedBundle: () => {},
  bundleQuantity: 1,
  dispatchBundleQuantity: () => {},
  isCheckoutLoading: false,
  dispatchIsCheckoutLoading: () => {},
  isPlanActionsOnView: false,
  dispatchIsPlanActionsOnView: () => {},
  isCartEmailModalOpen: false,
  dispatchIsCartEmailModalOpen: () => {},
};
export const ShoppingCartContext = createContext<ShoppingCartInitialState>(initialState);
