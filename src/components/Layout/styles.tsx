import styled from '@emotion/styled';
import { Stack } from '@mui/material';

export const StyledLayoutContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} component="main" />
))`
  height: 100%;
  padding: 40px 120px 0px;
  margin: 0;
  flex-grow: 1;
  @media (max-width: 768px) {
    padding: 40px 20px;
  }

  @media (max-width: 468px) {
    padding: 40px 0px;
  }
`;
