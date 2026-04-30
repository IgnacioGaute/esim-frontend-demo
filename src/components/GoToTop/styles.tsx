import styled from '@emotion/styled';
import { Fab } from '@mui/material';

export const StyledGoToTopContainer = styled(({ ...otherProps }) => <Fab {...otherProps} />)`
  position: fixed;
  bottom: 40px;
  right: 40px;
  height: 50px;
  text-align: center;
  font-size: 15px;
  z-index: 200000;
  background-color: rgb(40, 48, 115);
  &:hover {
    background-color: rgb(40, 48, 110);
  }
  @media (max-width: 394px) {
    right: 20px;
  }
`;
