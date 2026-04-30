import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledDrawerContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  width: 30%;
  height: 100vh;

  @media (max-width: 768px) {
    width: 100%;
    height: 100%;
  }
`;

export const StyledShoppingCartContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: column;
  padding: 0px 10px;
  gap: 10px;
  height: 100vh;
  @media (max-width: 768px) {
    height: 100%;
  }
`;
