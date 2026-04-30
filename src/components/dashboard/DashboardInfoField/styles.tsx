import styled from '@emotion/styled';
import { Box, Text } from '~/components/mui';

export const StyledInfoBox = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;
  background-color: #fff;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px 15px;
  width: 45%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    width: 90%;
  }
`;

export const StyledLabel = styled(({ ...otherProps }) => <Text component="span" {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  font-weight: bold;
  color: #2874a6;
  font-size: 18px;
`;

export const StyledValue = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  color: #555;
  font-weight: bold;
  font-size: 18px;
  font-family: 'Montserrat', sans-serif;
`;
