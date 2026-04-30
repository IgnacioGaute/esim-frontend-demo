import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledPrivacy = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;

  .privacy-container {
    padding: 0 5px 70px;
    margin-top: 40px;

    @media (max-width: 768px) {
      margin-top: 70px;
    }
  }

  .header-text {
    padding-left: 5px;
    font-size: 40px;
    position: relative;
    top: 10px;

    @media (max-width: 768px) {
      font-size: 30px;
      top: 60px;
    }
  }

  p {
    margin-top: 30px;
  }

  h2,
  h3 {
    color: #2874a6;
  }
`;
