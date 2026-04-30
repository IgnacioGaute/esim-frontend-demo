import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Text from '~/components/mui/Text';

export const StyledShoppingCartProductContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  flex-direction: row;
  border: 1px solid #d4d4d4;
  border-radius: 10px;
  width: 99%;
  height: auto;
  gap: 10px;
`;

export const StyledShoppingCartProductDays = styled(({ ...otherProps }) => (
  <Text {...otherProps} />
))`
  font-weight: 600;
  font-size: 1.125rem;
`;

export const StyledShoppingCartProductDataAmount = styled(({ ...otherProps }) => (
  <Text {...otherProps} />
))`
  color: #929292;
`;

export const StyledShoppingCartProductPrice = styled(({ ...otherProps }) => (
  <Text {...otherProps} />
))`
  font-weight: 600;
  font-size: 1.125rem;
`;

export const StyledShoppingCartProductQuantity = styled(({ ...otherProps }) => (
  <Text {...otherProps} />
))``;
