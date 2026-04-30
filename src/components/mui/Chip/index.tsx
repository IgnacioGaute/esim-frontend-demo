'use client';
import { ChipProps } from '@mui/material';
import React from 'react';
import { StyledChip } from './styles';

interface Props extends ChipProps {}

const Chip: React.FC<Props> = ({ ...props }) => {
  return <StyledChip {...props} />;
};

export default Chip;
