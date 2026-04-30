import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledBox = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat';
  text-align: center;
  padding: 20px 0;
  width: 100%;
  color: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 10px 0;
  }
`;

export const StyledBoxContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat';
  text-align: center;
  justify-content: center;
  padding: 20px 0;
  width: 80%;

  @media (max-width: 768px) {
    width: 90%;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;
