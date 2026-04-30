import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import { Box, Text } from '../mui';

export const StyledActionsntainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} component="section" />
))`
  position: fixed;
  bottom: 0;
  left: 0;
  height: 80px;
  background: white;
  align-items: center;
  justify-content: center;
  width: 100%;
  z-index: 10;
  box-shadow: 0px -7px 10px rgb(182 182 182 / 20%);
  animation: fade_in_show 0.75s;
  flex-direction: row;
  padding: 0px 60px;

  @media (max-width: 468px) {
    padding: 10px 10px;
  }
`;

export const StyledStickyDataAmount = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  color: #929292;
`;

export const StyledStickyContainer = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: row;
  width: 65%;
  gap: 20px;

  @media (max-width: 868px) {
    width: 100%;
    gap: 0px;
  }
`;

export const StyledStickyValuesContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 30%;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 468px) {
    flex-direction: column;
  }
`;

export const StyledStickyAddToCartActions = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 70%;

  @media (max-width: 468px) {
    width: 65%;
  }
`;

export const StyledStickyTextContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 468px) {
    flex-direction: column;
    height: 100%;
    align-items: start;
  }
`;
