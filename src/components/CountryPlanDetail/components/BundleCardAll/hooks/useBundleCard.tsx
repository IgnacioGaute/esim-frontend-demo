import { useShoppingCart } from '~/contexts';
import { Bundle } from '~/types/bundle';

const useBundleCard = (data: Bundle) => {
  const { selectedBundle, handleSelectBundle } = useShoppingCart();

  return {
    selectedBundle,
    handleSelectBundle: () => handleSelectBundle(data),
  };
};

export default useBundleCard;
