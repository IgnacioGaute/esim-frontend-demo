'use client';
import React from 'react';
import { AddToShoppingCart } from '../shoppingCart';
import { QuantityInput } from './components';
import { StyledAddToCartContainer, StyledQuantityAddTocCartContainer } from './styles';

interface Props {
  texts?: any;
  translate?: any;
}

const PlanActions: React.FC<Props> = ({ texts, translate }) => {
  return (
    <StyledQuantityAddTocCartContainer>
      <QuantityInput />
      <StyledAddToCartContainer>
        <AddToShoppingCart texts={texts} translate={translate} />
      </StyledAddToCartContainer>
    </StyledQuantityAddTocCartContainer>
  );
};

export default PlanActions;
