'use client';
import NorthIcon from '@mui/icons-material/North';
import React from 'react';
import Box from '../mui/Box';
import { StyledGoToTopContainer } from './styles';

const GoToTop: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Box
      sx={{
        '& > :not(style)': { m: 1 },
        position: 'fixed',
        zIndex: 1000,
      }}
      onClick={scrollToTop}
    >
      <StyledGoToTopContainer variant="extended" color="primary" aria-label="add">
        <NorthIcon />
      </StyledGoToTopContainer>
    </Box>
  );
};

export default GoToTop;
