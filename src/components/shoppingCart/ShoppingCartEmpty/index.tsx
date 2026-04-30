'use client';
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';
import { Stack } from '@mui/material';
import React from 'react';
import Text from '~/components/mui/Text';

interface Props {
  translate?: any;
  texts?: any;
}

const ShoppingCartEmpty: React.FC<Props> = ({ translate, texts }) => {
  return (
    <Stack justifyContent="center" alignItems="center" color="#696767de" height="100%" gap="20px">
      <RemoveShoppingCartIcon sx={{ fontSize: '70px' }} />
      <Text fontSize="14px" textAlign="center">
        {translate
          ? translate('shopping_cart.not_items_in_cart_text')
          : texts.not_items_in_cart_text}
      </Text>
    </Stack>
  );
};

export default ShoppingCartEmpty;
