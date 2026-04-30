import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import { Box } from '../mui';
import Text from '../mui/Text';

export const StyledContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: row;
  font-family: Montserrat;
  height: 100%;
  @media (max-width: 768px) {
    flex-direction: row;
  }
`;

export const StyledMainContentContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  gap: 35px;
  width: 100%;
  flex-direction: row;
  @media (max-width: 768px) {
    margin-top: 40px;
    flex-direction: column;
  }
`;

export const StyledContentContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  max-width: 70%;
  width: 100%;
  align-self: center;
  @media (max-width: 868px) {
    max-width: 100%;
    width: 100%;
  }
  @media (max-width: 768px) {
    max-width: 100%;
    width: 100%;
  }
`;

export const StyledHeadingContentContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  gap: 40px;
  width: 100%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledHeadingImageContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  width: 30%;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledHomeLogo = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 400px;
  height: 400px;
  object-fit: contain;
    @media(max-width: 868px) {
    display: none;
  }
  /* Estilos Responsivos */
  @media(max-width: 768px) {
    display: none;
  }
}
`;

export const StyledHomeHeading = styled(({ ...otherProps }) => (
  <Text {...otherProps} component="a" />
))`
  font-family: 'Montserrat';
  font-weight: bold;
  color: #2874a6;
  font-size: 20px;
  cursor: pointer;
  @media (max-width: 768px) {
    text-align: center;
  }
`;

export const StyledHomeHeading2 = styled(({ ...otherProps }) => (
  <Text {...otherProps} component="h1" />
))`
  font-family: 'Montserrat';
  font-weight: bold;
  color: #312e81;
  font-size: 2rem;
  // line-height: 1;
  // display: flex;
  // flex-direction: column;
  @media (max-width: 768px) {
    font-size: 1.25rem;
    text-align: center;
  }
`;

export const StyledHomeHeading3 = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  padding-top: 10px;
`;

export const StyledCarouselDesktopContainer = styled(({ ...otherProps }) => (
  <div {...otherProps} />
))`
  border: 1px solid red;
  // width: 100%;
  // height: auto;
  // // display: block;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledCarouselMobileContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: none;
  @media (max-width: 768px) {
    display: block;
  }
`;
