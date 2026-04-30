import styled from '@emotion/styled';
import { Box } from '~/components/mui';

export const StyledCartEmailModalContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 70%;
  height: 100%;
  align-self: center;
  align-items: center;
  justify-content: space-around;

  @media (max-width: 768px) {
    width: 100%;
    gap: 10px;
  }
`;
