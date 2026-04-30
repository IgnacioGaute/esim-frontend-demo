'use client';
import { Button, Stack } from '@mui/material';
import React from 'react';
import Text from '~/components/mui/Text';
import { useResellerSite } from '~/hooks';
import { bundlePrice } from '~/libs/bundlePrice';
import { useShoppingCartActions } from '../hooks';

interface Props {
  translate?: any;
  texts?: any;
  lang?: string;
}

const ShoppingCartTotal: React.FC<Props> = ({ translate, texts, lang }) => {
  const { handleCloseShoppingCart, handleGetTotalCart, handleContinue } = useShoppingCartActions(
    lang,
    translate
  );

  const { isResllerSite, resellerInfo } = useResellerSite();

  return (
    <>
      <Stack height="40%">
        <Stack direction="row" width="100%" justifyContent="space-between">
          <Text fontWeight="600" fontSize="1.35rem">
            Total:
          </Text>
          <Text fontWeight="600" fontSize="1.35rem">
            {bundlePrice(handleGetTotalCart())}
          </Text>
        </Stack>
      </Stack>
      <Stack gap="10px" height="60%">
        <Button
          fullWidth
          onClick={handleContinue}
          sx={{
            height: '45px',
            borderRadius: '10px',
            backgroundColor: isResllerSite ? resellerInfo?.palette?.primary : '#17427c',
            color: '#FFF',
            ':hover': {
              backgroundColor: isResllerSite ? resellerInfo?.palette?.secondary : '#3A80DB',
            },
            '&:disabled': {
              backgroundColor: '#D3E3F7',
            },
          }}
        >
          {translate ? translate('shopping_cart.continue') : texts.continue}
        </Button>
        <Button
          fullWidth
          onClick={handleCloseShoppingCart}
          sx={{
            height: '45px',
            borderRadius: '10px',
            backgroundColor: '#FFF',
            border: '2px solid',
            borderColor: '#17427c',
            color: '#000',
            ':hover': {
              backgroundColor: '#D3E3F7',
            },
          }}
        >
          {translate ? translate('shopping_cart.keep_shopping') : texts.keep_shopping}
        </Button>
      </Stack>
    </>
  );
};

export default ShoppingCartTotal;
