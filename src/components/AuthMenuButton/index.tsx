'use client';
import { Avatar, IconButton, Menu, MenuItem } from '@mui/material';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import React from 'react';
import { useAuthMenuButton } from './hooks';
import { StyledAuthMenuContainer } from './styles';

interface AuthMenuButtonProps {
  translate?: any;
}

const AuthMenuButton: React.FC<AuthMenuButtonProps> = ({ translate }) => {
  const { anchorEl, handleClick, handleClose, handleSplitName, open } = useAuthMenuButton();
  // const { translate } = useTranslateSite('auth_button');

  return (
    <StyledAuthMenuContainer>
      <IconButton
        id="basic-button"
        aria-controls={open ? 'basic-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        size="small"
      >
        <Avatar sx={{ width: '30px', height: '30px' }}>{handleSplitName()[0][0]}</Avatar>
      </IconButton>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'basic-button',
        }}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
            mt: 1.5,
            '& .MuiAvatar-root': {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem>
          <Link
            href="/dashboard/esim-user-details"
            passHref
            onClick={handleClose}
            style={{ textDecoration: 'none', color: '#000' }}
          >
            {translate ? translate('auth_button.user_esims') : 'Mis eSIMs'}
          </Link>
        </MenuItem>

        <MenuItem>
          <Link
            href="/dashboard/user"
            passHref
            onClick={handleClose}
            style={{ textDecoration: 'none', color: '#000' }}
          >
            {translate ? translate('auth_button.user_configuration') : 'Configuración'}
          </Link>
        </MenuItem>
        <MenuItem onClick={() => signOut({ redirect: true, callbackUrl: '/login' })}>
          {translate ? translate('auth_button.user_logout') : 'Cerrar sesión'}
        </MenuItem>
      </Menu>
    </StyledAuthMenuContainer>
  );
};

export default AuthMenuButton;
