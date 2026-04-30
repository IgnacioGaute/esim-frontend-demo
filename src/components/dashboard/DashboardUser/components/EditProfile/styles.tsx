import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledEditProfileContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  @media (max-width: 768px) {
    width: 100%;
  }
`;
