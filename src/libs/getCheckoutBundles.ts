import { BundleCart } from '~/contexts';

export const getCheckoutBundles = (bundles: BundleCart[]) => {
  return bundles.map(bundle => {
    const { name, quantity, price } = bundle;

    return {
      name,
      quantity,
      price,
    };
  });
};
