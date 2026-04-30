import styled from '@emotion/styled';
import { Stack } from '@mui/material';
import Text from '~/components/mui/Text';

export const StyledBundleCard = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  flex-direction: row;
  border: 1px solid #d4d4d4;
  width: 200px;
  height: auto;
  // height: 135px;
  padding: 20px 0px 10px 10px;
  border-radius: 10px;
  justify-content: space-between;
  background-color: ${props => (props.selected ? props.resellerColor || '#dcebfb' : '')};
  border-color: ${props => (props.selected ? '#1976d2;' : '')}
  gap: 15px;

  :hover {
    border: 1px solid #000;
    cursor: pointer;
    background-color: ${props => (props.resellerColor ? props.resellerColor : '#dcebfb')};
    border: 1px solid #1976d2;
  }

  @media(max-width: 768px) {
    width: 40%;
  }

  @media(max-width: 568px) {
    height: auto;
    width: 100%;

  }

  @media(max-width: 368px) {
    width: 100%;
  }
`;

export const StyledBundleCardDurationDays = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 600;
  font-size: 1.125rem;
`;

export const StyledBundleCardDataAmount = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  color: #929292;
`;

export const StyledBundleCardPrice = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 600;

  @media (max-width: 468px) {
    font-size: 1.125rem;
    align-text: left;
  }
`;
