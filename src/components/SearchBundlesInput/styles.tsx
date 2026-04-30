import styled from '@emotion/styled';
import { Box, Button } from '@mui/material';
import Image from 'next/image';

export const StyledInputContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 60%;
  @media (max-width: 1024px) {
    width: 100%;
  }
`;

export const StyledInputSearchButton = styled(({ ...otherProps }) => <Button {...otherProps} />)`
  height: 50px;
  color: white;
  background-color: grey;
  border-radius: 13px;
  :hover {
    background-color: #a6a3a3;
  }
`;

export const StyledCountryFlag = styled(Image)`
  border: 2px solid white;
  border-radius: 20%;
  width: 25px;
  height: 25px;
  object-fit: contain;
`;
