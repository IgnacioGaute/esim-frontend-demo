import styled from '@emotion/styled';
import { Box, Link } from '@mui/material';

export const StyledImprovementsPrincipalBox = styled(({ ...otherProps }) => (
  <Box {...otherProps} />
))`
  border: 1px solid #d3d3d3;
  width: 300px;
  height: 650px;
  gap: 30px;
  padding: 16px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledImprovementsPrincipalLink = styled(({ ...otherProps }) => (
  <Link {...otherProps} />
))`
  margin-bottom: 8px;
  color: #000;
  text-decoration: none;
  transition: color 0.3s;
  font-family: 'Montserrat';
  font-size: 16px;
  &:visited {
    color: #007bff;
  }
  &:hover {
    color: #03a9f4;
  }
  &:active {
    color: #0288d1;
  }

  &:hover {
    text-decoration: none;
  }
`;
