import styled from '@emotion/styled';
import { Button } from '@mui/material';

export const StyledCheckButton = styled(({ ...otherProps }) => <Button {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  background-color: #f0f0f0;
  border: 1px solid lightgray;
  border-radius: 10px;
  color: black;
  margin: 20px;
  padding: 10px 20px;
  font-size: 10px;
  width: 20%;
  box-shadow: none;

  &:hover {
    background-color: lightgray;
    box-shadow: none;
  }

  @media (max-width: 768px) {
    width: 40%;
  }
`;
