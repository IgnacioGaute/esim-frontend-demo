import styled from '@emotion/styled';
import { Button } from '@mui/material';
import { Box } from '~/components/mui';

export const StyledEsimCardContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  height: auto;
  border-radius: 10px;
  width: 300px;
  border: 1px solid #ddd;
  background-color: #fff;
  gap: 5px;
  padding: 10px;
  :hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
    cursor: pointer;
  }

  @media (max-width: 568px) {
    width: 100%;
  }
`;

export const StyledEsimCardCButton = styled(({ ...otherProps }) => <Button {...otherProps} />)`
  border-radius: 10px;
  height: 30px;
  background-color: #17427c;
  color: #fff;
  text-transform: none;

  :hover {
    background-color: #3a80db;
  }

  &:disabled {
    background-color: #d3e3f7;
  }
`;
