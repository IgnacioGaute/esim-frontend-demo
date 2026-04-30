'use client';
import React from 'react';
import { useShoppingCart } from '~/contexts';
import { useResellerSite } from '~/hooks';
import { StyledAddToShoppingCartButton } from './styles';

interface Props {
  onClick?: () => void;
  texts?: any;
  translate?: any;
}

const AddToShoppingCart: React.FC<Props> = ({ onClick, texts, translate }) => {
  const { selectedBundle, handleAddToCart, handleBundleQuantity } = useShoppingCart(translate);
  const { isResllerSite, resellerInfo } = useResellerSite();

  const handleClick = () => {
    handleAddToCart();
    onClick && onClick();
    handleBundleQuantity(1);
  };

  return (
    <StyledAddToShoppingCartButton
      onClick={handleClick}
      disabled={selectedBundle === null}
      resellerColor={isResllerSite ? resellerInfo?.palette?.primary : null}
    >
      {translate ? translate('shopping_cart.add_text') : texts?.add_text}
    </StyledAddToShoppingCartButton>
  );
};

export default AddToShoppingCart;
