import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledQuantityAddTocCartContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  flex-direction: row;
  width: 100%;
  max-height: 45px;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    max-height: none;
    gap: 5px;
  }
`;

export const StyledAddToCartContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  width: 70%;

  @media (max-width: 768px) {
    width: 90%;
    margin: 0 auto;
  }
`;
