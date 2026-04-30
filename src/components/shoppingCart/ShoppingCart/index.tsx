'use client';
import CloseIcon from '@mui/icons-material/Close';
import { Divider, Drawer, DrawerProps, IconButton, Stack } from '@mui/material';
import React from 'react';
import { Loader } from '~/components/mui';
import { useShoppingCart } from '~/contexts';
import ShoppingCartEmailModal from '../ShoppingCartEmailModal';
import ShoppingCartEmpty from '../ShoppingCartEmpty';
import ShoppingCartProduct from '../ShoppingCartProduct';
import ShoppingCartTotal from '../ShoppingCartTotal';
import { StyledDrawerContainer, StyledShoppingCartContainer } from './styles';

interface Props extends DrawerProps {
  translate?: any;
  texts?: any;
  lang?: string;
}

const ShoppingCart: React.FC<Props> = ({ translate, texts, lang, ...props }) => {
  const { isCartOpen, handleCloseShoppingCart, bundles, isCheckoutLoading } = useShoppingCart();

  return (
    <Drawer
      ModalProps={{ onBackdropClick: isCheckoutLoading ? undefined : handleCloseShoppingCart }}
      open={isCartOpen}
      anchor="right"
      className="drawer-mui"
      PaperProps={{
        component: StyledDrawerContainer,
      }}
      sx={{
        transition: 'transform 1s ease-in-out',
      }}
      {...props}
    >
      {isCheckoutLoading ? (
        <Stack width="100%" height="100%" justifyContent="center" alignItems="center">
          <Loader />
        </Stack>
      ) : (
        <StyledShoppingCartContainer>
          <Stack maxHeight="5%">
            <IconButton onClick={handleCloseShoppingCart} sx={{ alignSelf: 'flex-start' }}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Stack height="90%" justifyContent="space-between">
            {bundles.length === 0 ? (
              <ShoppingCartEmpty
                translate={translate}
                texts={{
                  not_items_in_cart_text:
                    'Aun no tienes paquetes de datos agregados al carrito de compras.',
                }}
              />
            ) : (
              <>
                <Stack height="70%" maxHeight="70%" gap="10px" overflow="auto">
                  {bundles.map(bundle => {
                    return (
                      <ShoppingCartProduct
                        product={bundle}
                        key={bundle.name}
                        translate={translate}
                      />
                    );
                  })}
                </Stack>
                <Divider orientation="horizontal" sx={{ margin: '10px 0px' }} />
                <Stack width="100%" minHeight="20%" gap="10px">
                  <ShoppingCartTotal
                    translate={translate}
                    texts={{ continue: 'Continuar', keep_shopping: 'Seguir comprando' }}
                    lang={lang}
                  />
                </Stack>
              </>
            )}
          </Stack>
        </StyledShoppingCartContainer>
      )}
      <ShoppingCartEmailModal translate={translate} />
    </Drawer>
  );
};

export default ShoppingCart;
