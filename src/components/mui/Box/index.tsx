import { Stack, StackProps } from '@mui/material';
import React from 'react';

interface Props extends StackProps {}

const Box: React.FC<Props> = ({ children, ...props }) => {
  return <Stack {...props}>{children}</Stack>;
};

export default Box;
