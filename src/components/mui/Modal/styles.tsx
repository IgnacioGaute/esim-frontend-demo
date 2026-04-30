import styled from '@emotion/styled';
import { Box } from '..';

export const StyledModalContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  position: absolute;
  flex-direction: column;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: ${props => (props.width !== undefined ? props.width : '50%')};
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.18);
  padding: 0;
  gap: 0;
  overflow: hidden;
  max-height: 90vh;

  @media (max-width: 768px) {
    width: 92%;
  }
`;
