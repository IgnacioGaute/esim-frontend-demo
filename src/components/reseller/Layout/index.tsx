'use client';

import { Suspense } from 'react';
import FooterHome from '~/components/FooterHome';
import { Box, Loader } from '~/components/mui';
import NavBar, { NavItems } from '~/components/NavBar';
import ShoppingCart from '~/components/shoppingCart/ShoppingCart';
import StickyPlanActions from '~/components/StickyPlanActions';
import { useShoppingCart } from '~/contexts';
import { useCompatibilityModal, useResellerSite, useResellerSiteGetData } from '~/hooks';

interface Props {
  children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
  const { resellerInfo, isLoading } = useResellerSite();
  const { handleCompatibilityModalOpen } = useCompatibilityModal();
  useResellerSiteGetData();

  const { isCartOpen, selectedBundle } = useShoppingCart();

  const navItems: NavItems = {
    isReseller: true,
    logoUrl: resellerInfo.navbar?.logo_url,
    items: [
      {
        label: 'Planes',
        href: '/reseller/esim',
      },
      {
        label: 'Nosotros',
        href: 'https://airtimetech.global/nosotros/',
      },
      {
        label: 'Contacto',
        href: 'https://wa.me/56936042388',
      },
      {
        label: 'Compatibilidad',
        href: '',
        onClick: () => {
          handleCompatibilityModalOpen();
        },
      },
    ],
    switchLanguage: false,
    itemHoverColor: resellerInfo.palette.primary,
  };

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
    add_text: 'Agregar al carrito',
  };

  return (
    <Suspense>
      {isLoading ? (
        <Box width="100vw" height="100vh" justifyContent="center" alignItems="center">
          <Loader />
        </Box>
      ) : (
        <>
          <NavBar navItems={navItems} />
          <Box width="100%">{children}</Box>
          {selectedBundle && <StickyPlanActions texts={texts} />}
          {isCartOpen && <ShoppingCart />}
          <FooterHome resellerInfo={resellerInfo} />
        </>
      )}
    </Suspense>
  );
};

export default Layout;
