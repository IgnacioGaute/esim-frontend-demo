'use client';
import React from 'react';
import CompatibleModal from '~/components/CompatibleModal';
import DashboardNav from '~/components/DashboardNav';
import DashboardEsimsDestinations from '~/components/DashboardNav/components/DashboardEsimsDestinations';
import FooterHome from '~/components/FooterHome';
import Box from '~/components/mui/Box';
import NavBar from '~/components/NavBar';
import PopularDestinations from '~/components/PopularDestinations';
import { ShoppingCart } from '~/components/shoppingCart';
import { useShoppingCart } from '~/contexts';
import { useCompatibilityModal, useMediaQuery, useTranslateSite } from '~/hooks';

interface Props {
  children: React.ReactNode;
}

const LayoutDashboard: React.FC<Props> = ({ children }) => {
  const { isCartOpen } = useShoppingCart();
  const isMobile = useMediaQuery('(max-width:600px)');

  const { handleCompatibilityModalOpen } = useCompatibilityModal();
  const { translate } = useTranslateSite();

  const navItems = {
    login: {
      label: translate('navbar.login'),
      href: '/login',
    },
    isReseller: false,
    items: [
      {
        label: translate('navbar.plans'),
        href: '/esim',
      },
      /* {
        label: translate('navbar.we'),
        href: 'https://airtimetech.global/nosotros/',
      },
      {
        label: translate('navbar.community'),
        href: 'https://wa.me/56936042388',
      },*/
      {
        label: translate('navbar.compatible'),
        href: '',
        onClick: () => {
          handleCompatibilityModalOpen();
        },
      },
    ],
    switchLanguage: true,
  };

  return (
    <>
      <NavBar navItems={navItems} translate={translate} />
      <Box
        width="100%"
        maxWidth="1440px"
        margin="0 auto"
        padding="20px 0px"
        gap="20px"
        sx={{ backgroundColor: '#fff' }}
        direction="row"
      >
        <DashboardNav />
        <Box
          width="100%"
          height="100%"
          sx={{ backgroundColor: '#fff', minHeight: '100vh', borderRadius: '15px' }}
          direction="row"
        >
          <>
            <Box width="100%" maxWidth="1440px" margin="0 auto">
              {children}
            </Box>
          </>
        </Box>
        {isCartOpen && <ShoppingCart />}
        <DashboardEsimsDestinations />
      </Box>
      {isMobile && (
        <Box
          width="100%"
          padding="10px"
          sx={{ backgroundColor: '#fff', borderRadius: '10px', display: 'block', mt: 2 }}
        >
          <PopularDestinations />
        </Box>
      )}
      <FooterHome />
      <CompatibleModal />
    </>
  );
};

export default LayoutDashboard;
