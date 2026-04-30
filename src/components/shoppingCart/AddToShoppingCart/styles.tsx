import styled from '@emotion/styled';
import { Button } from '@mui/material';

export const StyledAddToShoppingCartButton = styled(({ ...otherProps }) => (
  <Button {...otherProps} />
))`
  width: 100%;
  height: 100%;
  border-radius: 10px;
  background-color: ${props => (props.resellerColor ? props.resellerColor : '#17427c')};
  color: #fff;

  :hover {
    background-color: #3a80db;
  }

  &:disabled {
    background-color: #d3e3f7;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
