import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledAuthMenuContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  @media (max-width: 368px) {
    display: none;
  }
`;
