'use client';
import MenuIcon from '@mui/icons-material/Menu';
import { IconButton } from '@mui/material';
import React from 'react';
import { useBurgerMenu } from '~/hooks';
import { BurgerMenuDrawer } from './components';
import { StyledBurgerMenuContainer } from './styles';

interface BurgerMenuProps {
  translate?: any;
}

const BurgerMenu: React.FC<BurgerMenuProps> = ({ translate }) => {
  const { handleOpenBurgerMenu } = useBurgerMenu();

  return (
    <StyledBurgerMenuContainer>
      <IconButton onClick={handleOpenBurgerMenu}>
        <MenuIcon sx={{ width: '30px', height: '30px' }} />
      </IconButton>
      <BurgerMenuDrawer />
    </StyledBurgerMenuContainer>
  );
};

export default BurgerMenu;
