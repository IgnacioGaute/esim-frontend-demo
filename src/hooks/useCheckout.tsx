'use client';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { airtimeCheckoutEndpoint } from '~/consts/airtimeCheckoutEndpoint';
import { airtimeCheckoutExpressEndpoint } from '~/consts/airtimeCheckoutExpressEndpoint';
import { ShoppingCartContext } from '~/contexts';
import useExpressLoginStore from '~/stores/expressLoginStore';
import useAxios from './useAxios';
import useNotification from './useNotification';

interface HandleCheckout {
  token?: string;
  email?: string;
  cart: {
    products: any[];
    channel: string;
    action: string;
    type: string;
    esims: any[];
    referer_id?: string | null;
  };
}

const useCheckout = (translate?: any) => {
  const router = useRouter();
  const { requests } = useAxios();
  const { notification } = useNotification();
  const { isCheckoutLoading, dispatchIsCheckoutLoading } = React.useContext(ShoppingCartContext);
  const pathname = usePathname();
  const { dispatchIsExpressLoginLoading } = useExpressLoginStore();

  const handleCreateCheckout = (data: HandleCheckout) => {
    const { token, cart } = data;

    dispatchIsCheckoutLoading(true);
    return requests({
      url: airtimeCheckoutEndpoint,
      method: 'POST',
      data: {
        ...cart,
      },
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => {
        notification(
          translate
            ? translate('translate_notification.checkout.notification1')
            : 'Checkout creado',
          { variant: 'success' }
        );
        router.push(res.data.url_access + `&from=${pathname}`);
      })
      .catch(() => {
        notification(
          translate
            ? translate('translate_notification.checkout.notification2')
            : 'Error al crear el checkout',
          { variant: 'error' }
        );
      })
      .finally(() => dispatchIsCheckoutLoading(false));
  };

  const handleCreateCheckoutExpress = (data: HandleCheckout) => {
    const { token, cart, email } = data;

    dispatchIsExpressLoginLoading(true);
    return requests({
      url: airtimeCheckoutExpressEndpoint,
      method: 'POST',
      data: {
        ...cart,
        email,
      },
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => {
        notification(
          translate
            ? translate('translate_notification.checkout.notification1')
            : 'Checkout creado',
          { variant: 'success' }
        );
        router.push(res.data.url_access + `&from=${pathname}`);
      })
      .catch(() => {
        notification(
          translate
            ? translate('translate_notification.checkout.notification2')
            : 'Error al crear el checkout',
          { variant: 'error' }
        );
      })
      .finally(() => dispatchIsExpressLoginLoading(false));
  };

  return { handleCreateCheckout, isCheckoutLoading, handleCreateCheckoutExpress };
};

export default useCheckout;
