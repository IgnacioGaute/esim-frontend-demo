import styled from '@emotion/styled';
import { Box } from '~/components/mui';

export const StyledEsimCardFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  border: 2px solid white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  object-fit: cover;
`;

export const StyledAddToCartContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  gap: 10px;
  @media (max-width: 568px) {
    flex-direction: column;
  }
`;

export const StyledQtyContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 100%;
  @media (max-width: 568px) {
    width: 100%;
    align-self: center;
  }
`;

export const StyledButtonContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 60%;
  @media (max-width: 568px) {
    width: 100%;
  }
`;
