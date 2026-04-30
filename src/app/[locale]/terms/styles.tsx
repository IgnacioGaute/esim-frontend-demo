import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledTerms = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  .terms-container {
    padding: 0 5px 70px;
    margin-top: 40px;
  }
  .header-text {
    padding-left: 5px;
    font-size: 40px;
    position: relative;
    top: 10px;
  }
  p {
    margin-top: 30px;
  }
  h2,
  h3,
  strong {
    color: #2874a6;
  }
`;
