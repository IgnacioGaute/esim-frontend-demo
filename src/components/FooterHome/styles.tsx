import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Link from 'next/link';
import Text from '../mui/Text';

export const StyledFooter = styled(({ ...otherProps }) => (
  <Stack {...otherProps} component="footer" />
))`
  font-family: Montserrat;
  padding: 20px;
  gap: 20px;
  border-top: 1px solid lightgray;
  margin-top: 50px;
  // max-width: 1440px;
  // margin: 0 auto;
`;

export const StyledFooterLogo = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 150px;
`;

export const StyledFooterHeading = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: 'Montserrat';
  font-size: 1.125rem;
  font-weight: bold;
`;

export const StyledFooterHeart = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 13px;
  font-family: 'Montserrat';
  margin-top: 100px;

  /* Estilos Responsivos */
  @media (max-width: 768px) {
    text-align: center;
    margin-top: 0;
  }
`;

export const StyledFooterLi = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  list-style: none;
  margin: 20px 0 0;
  display: flex;
  :hover {
    cursor: pointer;
  }
`;

export const StyledFooterLiA = styled(({ ...otherProps }) => <a {...otherProps} />)`
  text-decoration: none;
  color: #000;
  font-size: 0.91rem;
`;

export const StyledFooterUl = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  margin: 0px;
  padding: 0px;
`;
export const StyledFooterLink = styled(({ ...otherProps }) => <Link href={''} {...otherProps} />)`
  text-decoration: none;
  color: black;
`;

export const StyledFooterLogoAndInfoContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  flex-direction: row;
  justify-content: space-between;
  gap: 20px;

  /* Estilos Responsivos */
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const StyledFooterInfoContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} component="nav" />
))`
  flex-direction: row;
  gap: 70px;

  /* Estilos Responsivos */
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const StyledFooterInfoContainerBox = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  /* Estilos Responsivos */
  @media (max-width: 768px) {
    text-align: center;
  }
`;
