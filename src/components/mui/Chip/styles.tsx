import styled from '@emotion/styled';
import { Chip } from '@mui/material';

export const StyledChip = styled(Chip)`
  &.MuiChip-root {
    border-radius: 5px;
  }

  & .MuiChip-label {
    font-size: 0.75rem;
    font-family: 'Roboto', 'Helvetica', 'Arial', sans-serif;
    font-weight: 600;
  }
`;
