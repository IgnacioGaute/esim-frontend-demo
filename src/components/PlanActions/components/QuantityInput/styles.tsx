import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledQuantityContainer = styled(({ ...otherProps }) => (
  <Stack component="section" {...otherProps} />
))`
  width: 100%;
  height: 100%;
  flex-direction: row;
  align-self: center;

  @media (max-width: 768px) {
    width: 60%;
  }
`;
