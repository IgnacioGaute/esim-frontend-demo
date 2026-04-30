import styled from '@emotion/styled';
import { Button } from '@mui/material';
import { Box, Text } from '~/components';

export const StyledChildrenBox = styled(({ ...otherProps }) => (
  <Box {...otherProps} component="form" />
))`
  height: 50%;
  gap: 20px;
  width: 60%;

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
    height: 40%;
  }
`;

export const StyledChildrenTitleBox = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  height: 20%;
  gap: 20px;

  @media (max-width: 768px) {
    height: 30%;
  }
`;

export const StyledTitle = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 2rem;
  font-weight: 600;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 1.325rem;
  }
`;

export const StyledButton = styled(Button)`
  width: 100%;
  padding: 13px;
  border-radius: 15px;
  background-color: #2874a6;
  color: white;
  border: 1px solid white;
  &:hover {
    background-color: #1a5a7e;
  }
`;
