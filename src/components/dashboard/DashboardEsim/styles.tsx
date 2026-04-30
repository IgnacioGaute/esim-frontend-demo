import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const EsimInfoContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: start;
  width: 100%;
  height: 90%;
  @media (max-width: 768px) {
    max-width: 100%;
  }

  @media (max-width: 568px) {
    margin-top: 40px;
    align-self: center;
  }
`;

export const EsimInfoHeader = styled(({ ...otherProps }) => <h2 {...otherProps} />)`
  font-size: 24px;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
`;

export const EsimInfoContent = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 15px;
`;
export const StyledContainer = styled.div`
  background-color: #e0f7fa; /* Azul claro */
  padding: 20px;
  border-radius: 5px;
  color: #00796b; /* Texto en azul oscuro */
  font-family: Arial, sans-serif;
  font-size: 16px;
  text-align: left;

  a {
    color: #0288d1; /* Azul intenso */
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;
