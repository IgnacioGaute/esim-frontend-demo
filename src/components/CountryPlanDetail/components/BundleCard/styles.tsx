import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Text from '~/components/mui/Text';

export const StyledBundleCard = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: column;
  border: 1px solid #d4d4d4;
  width: 100%;
  height: 100%;
  min-height: 220px;
  padding: 20px 10px 10px 10px;
  border-radius: 10px;
  justify-content: space-between;
  background-color: ${props => (props.selected ? props.resellerColor || '#dcebfb' : '')};
  border-color: ${props => (props.selected ? '#1976d2' : '#d4d4d4')};
  gap: 20px;
  min-width: 0;
  overflow: hidden;
  box-sizing: border-box;

  :hover {
    border: 1px solid #1976d2;
    cursor: pointer;
    background-color: ${props => (props.resellerColor ? props.resellerColor : '#dcebfb')};
  }

  @media (max-width: 1366px) {
    min-height: 200px;
    padding: 16px 8px 10px 8px;
  }

  @media (max-width: 768px) {
    min-height: 190px;
  }
`;

export const StyledBundleCardDurationDays = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 600;
  font-size: 42px;
  line-height: 0.95;
  text-transform: capitalize;
  color: #5d5c5c;
  flex-shrink: 0;
  white-space: nowrap;

  @media (max-width: 1366px) {
    font-size: 34px;
  }

  @media (max-width: 1024px) {
    font-size: 30px;
  }

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;
export const StyledBundleCardEtiqueta = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 500;
  font-size: 20px;
  line-height: 1;
  color: #5d5c5c;
  text-transform: capitalize;
  min-width: 0;
  max-width: 100%;
  word-break: break-word;
  overflow-wrap: anywhere;
  white-space: normal;

  @media (max-width: 1366px) {
    font-size: 16px;
  }

  @media (max-width: 1024px) {
    font-size: 15px;
  }

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

export const StyledBundleCardDataAmount = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  color: #929292;
  word-break: break-word;
  overflow-wrap: anywhere;
  text-align: center;
  line-height: 1.35;
`;

export const StyledBundleCardPrice = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 600;
  font-size: 1rem;
  text-align: center;
`;