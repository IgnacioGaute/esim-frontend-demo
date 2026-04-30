import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Badge, IconButton, Tooltip } from '@mui/material';
import React from 'react';
import { useShoppingCart } from '~/contexts';

interface Props {
  translate?: any;
}

const ShoppingCartButton: React.FC<Props> = ({ translate }) => {
  const { handleShoppingCart, handleGetTotalQuantityCart } = useShoppingCart();

  return (
    <IconButton onClick={handleShoppingCart}>
      <Badge badgeContent={handleGetTotalQuantityCart()} color="primary">
        <Tooltip title={translate ? translate('navbar.iconCart') : ''}>
          <ShoppingCartIcon sx={{ width: '30px', height: '30px' }} />
        </Tooltip>
      </Badge>
    </IconButton>
  );
};

export default ShoppingCartButton;
