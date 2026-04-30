import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledHelp = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  .privacy-container {
    padding: 0 5px 70px;
    margin-top: 40px;
     @media (max-width: 768px) {
      margin-top: 70px;
    }
  }
  .header-text {
    color: black;
    padding-left: 5px;
    font-size: 40px;
    position: relative;
    top: 10px;

    @media (max-width: 768px) {
      font-size: 30px;
      top: 60px;
    }
  }
  h1 {
    color: #2874a6;
  }
  }
`;
