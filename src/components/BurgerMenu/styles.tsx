import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledBurgerMenuContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  display: none;
  @media (max-width: 768px) {
    display: flex;
  }
`;
