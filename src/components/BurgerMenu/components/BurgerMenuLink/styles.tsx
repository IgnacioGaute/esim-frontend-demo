import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Link from 'next/link';

export const StyledBurgerMenuLinkContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  gap: 15px;
`;

export const StyledBurgerMenuLinkAndIcon = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: row;
  justify-content: space-between;
`;

export const StyledBurgerMenuLink = styled(({ ...otherProps }) => (
  <Link href={''} {...otherProps} />
))`
  font-weight: 500;
  font-family: 'Montserrat';
  text-decoration: none;
  color: black;
  display: flex;
  width: 100%;
  justify-content: space-between;
  font-size: 1.25rem;
`;
