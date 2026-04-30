'use client';
import { useSearchParams } from 'next/navigation';
import React, { Suspense, useEffect } from 'react';
import { useShoppingCart } from '~/contexts';
import { useCompatibilityModal, useTranslateSite } from '~/hooks';
import useResellerStore from '~/stores/resellerStore';
import CompatibleModal from '../CompatibleModal';
import FooterHome from '../FooterHome';
import { Box } from '../mui';
import NavBar from '../NavBar';
import { ShoppingCart } from '../shoppingCart';
import StickyPlanActions from '../StickyPlanActions';
import { StyledLayoutContainer } from './styles';

interface Props {
  children?: React.JSX.Element | React.JSX.Element[];
}

const Layout: React.FC<Props> = ({ children }) => {
  const { isCartOpen, selectedBundle, handleBundles } = useShoppingCart();
  const query = useSearchParams();
  const goBackFromParams = query.get('goBackFrom');
  const { handleCompatibilityModalOpen } = useCompatibilityModal();
  const { translate, lang } = useTranslateSite();

  React.useEffect(() => {
    if (goBackFromParams && goBackFromParams === 'checkout') {
      const getCartFromLocalStorage = localStorage.getItem('checkout');
      const parse = JSON.parse(getCartFromLocalStorage!);
      handleBundles(parse);
    }
  }, []);

  const navItems = {
    login: {
      label: translate('navbar.login'),
      href: '/login',
    },
    contact: {
      href: `/${lang}/contact`,
    },
    isReseller: false,
    items: [
      {
        label: translate('navbar.plans'),
        href: `/${lang}/esim`,
      },
      /*{
        label: translate('navbar.we'),
        href: 'https://airtimetech.global/nosotros/',
      },
      {
        label: translate('navbar.community'),
        href: 'https://wa.me/56936042388',
      },*/
      {
        label: translate('navbar.compatible'),
        href: `/${lang}/compatibility`,
        /*onClick: () => {
          handleCompatibilityModalOpen();
        },*/
      },
    ],
    switchLanguage: true,
  };
  const { isResllerSite, dispatchIsResellerSite } = useResellerStore();

  useEffect(() => {
    if (isResllerSite) {
      dispatchIsResellerSite(false);
    }
  }, [isResllerSite]);

  return (
    <Suspense>
      <NavBar navItems={navItems} translate={translate} />
      <StyledLayoutContainer>
        <Box maxWidth="1440px" width="100%">
          {children}
        </Box>
      </StyledLayoutContainer>

      {selectedBundle && <StickyPlanActions translate={translate} />}
      {isCartOpen && <ShoppingCart lang={lang} translate={translate} />}
      <CompatibleModal />
      <FooterHome translate={translate} />
    </Suspense>
  );
};

export default Layout;
