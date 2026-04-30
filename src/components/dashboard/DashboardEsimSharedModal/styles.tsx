import styled from '@emotion/styled';
import { Button as MuiButton, TextField as MuiTextField } from '@mui/material';

export const StyledTextField = styled(MuiTextField)`
  margin-bottom: 20px;
  width: 100%;
  border-radius: 10px;

  & .MuiOutlinedInput-root {
    fieldset {
      border-radius: 10px;
    }
  }
`;

export const StyledButton = styled(MuiButton)`
  width: 100%;
  padding: 13px;
  border-radius: 15px;
  background-color: #2874a6;
  color: white;
  border: 1px solid white;
  &:hover {
    background-color: #1a5a7e;
  }
  @media (max-width: 768px) {
    width: 80%;
  }
`;
