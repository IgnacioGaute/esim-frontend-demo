import styled from '@emotion/styled';
import { AppBar, Stack } from '@mui/material';
import Link from 'next/link';

export const StyledNavContainer = styled(({ ...otherProps }) => (
  <AppBar component="header" {...otherProps} />
))`
  background-color: #fff;
  padding: 14px 60px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 0 auto;
  font-family: 'Montserrat', sans-serif;
  border-bottom: 1px solid lightgray;
  box-shadow: none;
  position: static;

  @media (max-width: 768px) {
    position: fixed;
  }
`;

export const StyledCartBurgerMenuContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  flex-direction: row;
  gap: 20px;
  align-items: center;

  @media (max-width: 768px) {
    gap: 5px;
  }
`;

export const NavStyled = styled(({ ...otherProps }) => <Stack component="nav" {...otherProps} />)`
  @media (max-width: 991px) {
    align-items: center;
    display: none;
  }
`;

export const NavIconStyled = styled(({ ...otherProps }) => (
  <Stack component="nav" {...otherProps} />
))`
  @media (max-width: 768px) {
    align-items: center;
    display: none;
  }
`;

export const NavStyledUl = styled(({ ...otherProps }) => <Stack component="ul" {...otherProps} />)`
  flex-direction: row;
  margin: 0px;
  padding: 0px;
  list-style: none;
`;

export const NavStyledLi = styled(({ ...otherProps }) => <li {...otherProps} />)`
  display: flex;
  flex-direction: row;

  @media (max-width: 768px) {
    gap: 10px;
  }
`;

export const StyledNavLink = styled(Link, {
  shouldForwardProp: prop => prop !== '$active' && prop !== '$itemHoverColor',
})<{ $itemHoverColor?: string; $active?: boolean }>`
  font-weight: bold;
  font-family: 'Montserrat';
  color: rgba(0, 0, 0, 0.54);
  text-decoration: none;
  text-underline-offset: 4px;
  text-decoration-thickness: 2px;
  text-decoration-color: ${({ $itemHoverColor }) => $itemHoverColor || 'currentColor'};
  display: inline-block;
  padding: 0 10px;
  line-height: 1.2;
  position: relative;

  &:hover,
  &:focus-visible {
    text-decoration-line: underline;
  }

  ${({ $active }) => $active && `text-decoration-line: underline;`}
`;

export const StyledNavLinkLogin = styled(Link)`
  font-weight: 450;
  font-family: 'Montserrat';
  text-decoration: none;
  color: black;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid lightgray;
  border-radius: 15px;
  width: 90px;
  height: 40px;

  :hover {
    background-color: lightgray;
  }
`;

export const NavStyledImage = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 150px;
  height: 48px;
  vertical-align: middle;

  @media (max-width: 768px) {
    margin-left: -40px;
    margin-right: 5px;
    padding-top: 5px;
  }
`;
