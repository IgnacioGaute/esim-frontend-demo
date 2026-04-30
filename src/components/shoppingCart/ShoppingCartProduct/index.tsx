'use client';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveOutlinedIcon from '@mui/icons-material/RemoveOutlined';
import { Button, Divider, IconButton, Stack } from '@mui/material';
import React from 'react';
import BundleAmountData from '~/components/BundleAmountData';
import BundleDuration from '~/components/BundleDurationAll';
import { BundleCart } from '~/contexts';
import { bundlePrice } from '~/libs/bundlePrice';
import { useShoppingCartActions } from '../hooks';
import {
  StyledShoppingCartProductContainer,
  StyledShoppingCartProductDataAmount,
  StyledShoppingCartProductDays,
  StyledShoppingCartProductPrice,
  StyledShoppingCartProductQuantity,
} from './styles';

interface Props {
  product: BundleCart;
  translate?: any;
}

const ShoppingCartProduct: React.FC<Props> = ({ product, translate }) => {
  const { handleAddProductQuantity, handleRemoveProduct, handleRemoveProductQuantity } =
    useShoppingCartActions();

  const texts = {
    bundles: {
      unlimited: 'Datos ilimitados',
      unlimited_plus: 'Datos ilimitados plus',
      data_plans: 'GB de datos',
      not_bundles: 'No tenemos bundles disponibles.',
    },
    roaming: {
      roaming_in: 'Roaming en',
      roaming_out: 'Roaming fuera',
      roaming_text: 'Roaming',
    },
    duration_days: {
      day: 'día',
      days: 'días',
    },
  };

  return (
    <StyledShoppingCartProductContainer>
      <Stack width="60%" justifyContent="space-between" padding="10px" gap="5px">
        <Stack>
          <StyledShoppingCartProductDays>
            {product.countries[0].name} -{' '}
            {<BundleDuration bundleDuration={product.duration} translate={translate} />}
          </StyledShoppingCartProductDays>
          <StyledShoppingCartProductDataAmount>
            <BundleAmountData bundle={product} translate={translate} texts={texts} />
          </StyledShoppingCartProductDataAmount>
        </Stack>
        <Stack>
          <StyledShoppingCartProductPrice>
            {bundlePrice(product.price)}
          </StyledShoppingCartProductPrice>
        </Stack>
      </Stack>
      <Stack width="40%" height="100%" direction="row" justifyContent="center" alignItems="center">
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          gap="20px"
          width="70%"
          marginRight="10px"
        >
          <IconButton
            sx={{ width: '30px', height: '30px' }}
            onClick={() => handleRemoveProductQuantity(product)}
          >
            <RemoveOutlinedIcon />
          </IconButton>
          <StyledShoppingCartProductQuantity>{product.quantity}</StyledShoppingCartProductQuantity>
          <IconButton
            sx={{ width: '30px', height: '30px' }}
            onClick={() => handleAddProductQuantity(product)}
          >
            <AddOutlinedIcon />
          </IconButton>
        </Stack>
        <Divider orientation="vertical" />
        <Stack direction="row" width="30%" height="100%">
          <Button
            fullWidth
            onClick={() => handleRemoveProduct(product)}
            sx={{
              minWidth: '0px',
              borderRadius: '0px',
              borderTopRightRadius: '5px',
              borderEndEndRadius: '5px',
            }}
          >
            <DeleteIcon />
          </Button>
        </Stack>
      </Stack>
    </StyledShoppingCartProductContainer>
  );
};

export default ShoppingCartProduct;
