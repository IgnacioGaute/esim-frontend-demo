'use client';
import CloseIcon from '@mui/icons-material/Close';
import { Drawer, IconButton, Stack } from '@mui/material';
import { signOut, useSession } from 'next-auth/react';
import React from 'react';
import { useBurgerMenu } from '~/hooks';
import BurgerMenuLink from '../BurgerMenuLink';

interface BurgerMenuDrawerProps {
  translate?: any;
}

const BurgerMenuDrawer: React.FC<BurgerMenuDrawerProps> = ({ translate, ...props }) => {
  // const { translate } = useTranslateSite('burger_menu_drawer');
  const { handleCloseBurgerMenu, isBurgerMenuOpen } = useBurgerMenu();
  const { data: session } = useSession();

  const handleLogout = () => {
    signOut({ callbackUrl: '/login' });
  };

  const menuItems = [
    {
      href: '/esim',
      text: translate ? translate('burger_menu_drawer.plans') : 'Planes',
      session: true,
    },
    {
      href: 'https://airtimetech.global/nosotros/',
      text: translate ? translate('burger_menu_drawer.we') : 'Nosotros',
      session: true,
    },
    {
      href: '/dashboard/esim-user-details',
      text: translate ? translate('burger_menu_drawer.my_account') : 'Mi cuenta',
      session: false,
    },
    {
      href: '/help',
      text: translate ? translate('burger_menu_drawer.faqs') : 'FAQs',
      session: true,
    },
  ];

  return (
    <Drawer
      ModalProps={{ onBackdropClick: handleCloseBurgerMenu }}
      open={isBurgerMenuOpen}
      anchor="right"
      className="burger-menu"
      PaperProps={{
        sx: { width: '100%', height: '100vh' },
      }}
      sx={{
        transition: 'transform 1s ease-in-out',
      }}
      {...props}
    >
      <Stack padding="20px" gap="10px" height="100vh">
        <Stack>
          <IconButton onClick={handleCloseBurgerMenu} sx={{ alignSelf: 'flex-start' }}>
            <CloseIcon />
          </IconButton>
        </Stack>
        <Stack width="100%" height="100%" padding="10px" gap="15px">
          {menuItems.map(link => {
            if (!link.session && session) return null;

            return (
              <BurgerMenuLink
                link={link.href}
                text={link.text}
                key={link.href}
                onClick={handleCloseBurgerMenu}
              />
            );
          })}
          {session && (
            <BurgerMenuLink
              link="/dashboard/esim-user-details"
              text={translate ? translate('my_esims') : 'Mis eSIMs'}
              onClick={handleCloseBurgerMenu}
            />
          )}
          {session && (
            <BurgerMenuLink
              link="/dashboard/user"
              text={translate ? translate('settings') : 'Configuración'}
              onClick={handleCloseBurgerMenu}
            />
          )}
          {session && (
            <BurgerMenuLink
              link="#"
              text={translate ? translate('burger_menu_drawer.logout') : 'Cerrar sesión'}
              onClick={handleLogout}
            />
          )}
        </Stack>
      </Stack>
    </Drawer>
  );
};

export default BurgerMenuDrawer;
