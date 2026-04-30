import styled from '@emotion/styled';
import { TextField } from '@mui/material';
import { Box } from '~/components/mui';

export const StyledCartEmailModalContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 100%;
  height: 100%;
  gap: 20px;
  align-self: center;
  align-items: center;
  // justify-content: space-around;

  @media (max-width: 768px) {
    width: 100%;
    gap: 10px;
    margin-top: 20px;
  }
`;

export const StyledContainer = styled(({ ...otherProps }) => (
  <Box {...otherProps} component="form" />
))`
 width:70%; 


   @media (max-width: 768px) {
    width: 100%;
  }


}
`;

export const StyledTextField = styled(TextField)`
  margin-bottom: 20px;
  width: 100%;
  border-radius: 10px;

  & .MuiOutlinedInput-root {
    fieldset {
      border-radius: 10px;
    }
  }
`;
