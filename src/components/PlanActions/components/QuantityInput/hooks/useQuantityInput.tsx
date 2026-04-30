import { useShoppingCart } from '~/contexts';

const useQuantityInput = () => {
  const { bundleQuantity, handleBundleQuantity } = useShoppingCart();

  const handleAddQuantity = () => {
    const qty = bundleQuantity <= 0 ? 1 : bundleQuantity + 1;

    handleBundleQuantity(qty);
  };

  const handleRestQuantity = () => {
    const qty = bundleQuantity <= 0 ? 1 : bundleQuantity - 1;

    handleBundleQuantity(qty);
  };
  return {
    handleRestQuantity,
    handleAddQuantity,
    bundleQuantity,
    handleBundleQuantity,
  };
};

export default useQuantityInput;
