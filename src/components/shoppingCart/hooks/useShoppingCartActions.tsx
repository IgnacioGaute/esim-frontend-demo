'use client';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { referralCodeKeyName } from '~/consts/referralCodeKeyName';
import { BundleCart, useShoppingCart } from '~/contexts';
import { useCheckout } from '~/hooks';
import { getCheckoutBody } from '~/libs/getCheckoutBody';
import { getCheckoutBundles } from '~/libs/getCheckoutBundles';

const useShoppingCartActions = (lang: string = 'es', translate?: any) => {
  const { handleCreateCheckout, handleCreateCheckoutExpress } = useCheckout();
  const { data: session } = useSession();
  const { handleCloseShoppingCart, bundles, handleBundles, handleGetTotalCart } = useShoppingCart();
  const router = useRouter();

  const handleAddProductQuantity = (bundle: BundleCart) => {
    const updateBundle = bundles.map(cartBundle => {
      if (bundle.name === cartBundle.name) {
        return {
          ...cartBundle,
          quantity: cartBundle.quantity + 1,
        };
      }

      return {
        ...cartBundle,
      };
    });

    handleBundles(updateBundle);
  };

  const handleRemoveProductQuantity = (bundle: BundleCart) => {
    if (bundle.quantity === 1) {
      return handleRemoveProduct(bundle);
    }

    const updateBundle = bundles.map(cartBundle => {
      if (bundle.name === cartBundle.name) {
        return {
          ...cartBundle,
          quantity: cartBundle.quantity - 1,
        };
      }

      return {
        ...cartBundle,
      };
    });

    handleBundles(updateBundle);
  };

  const handleRemoveProduct = (bundle: BundleCart) => {
    const updateBundle = bundles.filter(cartBundle => bundle.name !== cartBundle.name);

    handleBundles(updateBundle);
  };

  const handleContinue = async () => {
    if (!session) {
      handleCloseShoppingCart();
      return router.push(`${translate ? `/${lang}/express-login` : '/reseller/express-login'}`);
    }

    return await handleCheckout();
  };

  const handleCheckoutExpress = async (email: string) => {
    const bundlesCheckout = getCheckoutBundles(bundles);
    const totalCheckout = handleGetTotalCart();
    const bodyCheckout = getCheckoutBody(bundlesCheckout, totalCheckout);
    const referralCode = localStorage.getItem(referralCodeKeyName);
    localStorage.setItem('checkout', JSON.stringify(bundles));
    bodyCheckout.lang = lang;

    handleCreateCheckoutExpress({ email, cart: { ...bodyCheckout, referer_id: referralCode } });
  };

  const handleCheckout = async () => {
    const bundlesCheckout = getCheckoutBundles(bundles);
    const totalCheckout = handleGetTotalCart();
    const referralCode = localStorage.getItem(referralCodeKeyName);
    const bodyCheckout = getCheckoutBody(bundlesCheckout, totalCheckout);
    localStorage.setItem('checkout', JSON.stringify(bundles));
    bodyCheckout.lang = lang;

    handleCreateCheckout({
      token: session?.access_token,
      cart: { ...bodyCheckout, referer_id: referralCode },
    });
  };

  return {
    session,
    handleContinue,
    handleGetTotalCart,
    handleRemoveProduct,
    handleCloseShoppingCart,
    handleAddProductQuantity,
    handleRemoveProductQuantity,
    handleCheckoutExpress,
  };
};

export default useShoppingCartActions;
