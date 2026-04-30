'use client';
import React from 'react';
import { useNotification } from '~/hooks';
import { ShoppingCartContext } from '../ShoppingCart';

const useShoppingCart = (translate?: any) => {
  const {
    isCartOpen,
    dispatchIsCartOpen,
    bundles,
    dispatchBundles,
    selectedBundle,
    dispatchSelectedBundle,
    bundleQuantity,
    dispatchBundleQuantity,
    isCheckoutLoading,
    isPlanActionsOnView,
    dispatchIsPlanActionsOnView,
    isCartEmailModalOpen,
    dispatchIsCartEmailModalOpen,
  } = React.useContext(ShoppingCartContext);
  const { notification } = useNotification();

  const handleShoppingCart = () => dispatchIsCartOpen(prev => !prev);

  const handleOpenShoppingCart = () => dispatchIsCartOpen(true);

  const handleCloseShoppingCart = () => dispatchIsCartOpen(false);

  const handleBundles = (bundlesData: any[]) => dispatchBundles(bundlesData);

  const handleSelectBundle = (bundle: any) => dispatchSelectedBundle(bundle);

  const handleBundleQuantity = (qty: number) => dispatchBundleQuantity(qty);

  const handleAddBundle = (bundle: any) => dispatchBundles([...bundles, bundle]);

  const handlePlanActionsOnView = (value: boolean) => dispatchIsPlanActionsOnView(value);

  const handleCartEmailModal = (value: boolean) => dispatchIsCartEmailModalOpen(value);

  const handleRemoveBundle = (bundleName: string) =>
    dispatchBundles(bundles.filter(bundle => bundle.name !== bundleName));

  const handleAddToCart = () => {
    const isAlreadyInCart = bundles.find((bundle: any) => bundle.name === selectedBundle?.name);

    if (isAlreadyInCart) {
      const updateBundle = bundles.map(bundle => {
        if (bundle.name === selectedBundle?.name) {
          return {
            ...bundle,
            quantity: bundleQuantity,
          };
        }

        return { ...bundle };
      });

      return dispatchBundles(updateBundle);
    }

    handleAddBundle({
      ...selectedBundle,
      quantity: bundleQuantity,
    });
    notification(`${translate ? translate('shopping_card.text') : 'Plan agregado al carrito'}`, {
      variant: 'success',
    });
    handleOpenShoppingCart();
  };

  const handleGetTotalCart = () => {
    const getTotal = bundles.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    return parseFloat(getTotal.toFixed(2));
  };

  const handleGetTotalQuantityCart = () => {
    const getTotalQuantity = bundles.reduce((total, item) => {
      return total + item.quantity;
    }, 0);

    return getTotalQuantity;
  };

  return {
    bundles,
    isCartOpen,
    handleBundles,
    bundleQuantity,
    selectedBundle,
    handleAddBundle,
    handleAddToCart,
    isCheckoutLoading,
    handleGetTotalCart,
    handleShoppingCart,
    handleSelectBundle,
    handleRemoveBundle,
    isPlanActionsOnView,
    handleBundleQuantity,
    handleOpenShoppingCart,
    handleCloseShoppingCart,
    handlePlanActionsOnView,
    handleGetTotalQuantityCart,
    isCartEmailModalOpen,
    handleCartEmailModal,
  };
};

export default useShoppingCart;
