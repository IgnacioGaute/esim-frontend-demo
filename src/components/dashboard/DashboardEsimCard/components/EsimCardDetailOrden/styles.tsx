import styled from '@emotion/styled';
import { Box } from '~/components/mui';

export const StyledDetailContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;
