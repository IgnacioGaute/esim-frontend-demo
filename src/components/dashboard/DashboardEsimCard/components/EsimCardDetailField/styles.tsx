import styled from '@emotion/styled';
import { Box, Text } from '~/components/mui';

export const StyledHeaderDetail = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-weight: 600;
  font-size: 1rem;
`;

export const StyledOrdenDetailContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  gap: 5px;
`;

export const StyledDetailContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const StyledHeaderDetailValue = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  text-align: end;
  font-weight: 600;
`;
