import styled from '@emotion/styled';

import { Typography } from '@mui/material';
import Link from 'next/link';
import Box from '../mui/Box';

export const NavStyledPage = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  display: flex;
  margin-bottom: 30px;
`;
export const NavStyledLink = styled(({ ...otherProps }) => <Link href="" {...otherProps} />)`
  text-decoration: none;
  color: black;
  font-weight: bold;
`;

export const NavStyledTypography = styled(({ ...otherProps }) => <Typography {...otherProps} />)`
  font-weight: bold;
  color: ${props => props.breadcrumbColor || '#2874a6'};
`;
