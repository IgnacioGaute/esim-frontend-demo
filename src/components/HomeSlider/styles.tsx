import styled from '@emotion/styled';
import { Box, Text } from '../mui';

export const StyledCarouselImage = styled(({ ...otherProps }) => <img {...otherProps} />)`
  border-radius: 10px;
  border-color: #fff;
`;

export const StyledCarouselContainer = styled(Box)`
  width: 70%;
  height: 100%;
  align-self: center;

  @media (min-width: 769px) {
    margin-left: auto;
    margin-right: 0;
    align-self: flex-end;
  }

  @media (max-width: 768px) {
    align-self: center;
  }
`;

export const StyledCarouselMainContainer = styled(Box)`
  width: 70%;
  justify-content: center;
  align-items: center;
  z-index: -1;

  @media (min-width: 769px) {
    justify-content: flex-end;
    width: 70%;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledCarouselNormalContainer = styled(Box)`
  width: 100%;

  @media (max-width: 768px) {
    width: 70%;
  }
`;

export const StyledCarouselSlide = styled(Box)`
  position: relative;
  text-align: center;
  width: 70%;
  height: 100%;
  align-self: center;

  @media (min-width: 769px) {
    align-self: flex-end;
    width: auto;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledCarouselSlideText = styled(Box)`
  color: #fff;
  width: 100%;
  height: 100%;
  position: absolute;
  justify-content: end;
`;

export const StyledCarouselSlideTextContainer = styled(Box)`
  width: 70%;
  margin: 35px;
  margin-bottom: 80px;
  text-align: left;

  @media (min-width: 769px) {
    margin-left: auto;
  }

  @media (max-width: 768px) {
    margin: 20px;
    margin-bottom: 30px;
  }
`;

export const StyledCarouselTextTitle = styled(({ ...otherProps }) => (
  <Text component="h2" {...otherProps} />
))`
  font-size: 1.25rem;
  font-weight: 700;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const StyledCarouselTextDescription = styled(({ ...otherProps }) => (
  <Text component="p" {...otherProps} />
))`
  font-size: 0.85rem;
  margin-top: 10px;
  font-weight: 500;

  @media (max-width: 768px) {
    font-size: 0.65rem;
  }
`;
