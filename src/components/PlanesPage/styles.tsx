import styled from '@emotion/styled';
import { Box, Stack } from '@mui/material';
import Text from '../mui/Text';

export const StyledResult = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
`;

export const StyledResultCard = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  font-family: 'Montserrat';
  width: 280px;
  border: 1px solid lightgray;
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.1s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px 20px;

  :hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    .target {
      width: calc(100% - 40px); /* Resta el padding de los lados */
      max-width: 280px; /* Limita el ancho máximo */
      margin: 20px;
    }
  }
`;

export const StyledResultCardImage = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 320px;
  height: 300px;
  object-fit: cover;
  border-radius: 15px;
  bottom: 20px;
`;

export const StyledResultCardImageFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  border: 2px solid white;
  border-radius: 50%;
  width: 60px;
  height: 60px;
  object-fit: cover;
  margin-top: 10px;
  position: relative;
  top: -50px;
`;

export const StyledResultCardTitle = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  margin-top: 10px;
  font-size: 1.5rem;
  font-weight: 700;
  word-wrap: break-word;
  overflow-wrap: break-word;
`;

export const StyledResultCardFrom = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: 'Montserrat';
  font-size: 1.2rem;
  color: grey;
`;

export const StyledResultCardPrice = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: 'Montserrat';
  font-size: 1.2rem;
  font-weight: bold;
`;

export const StyledResultInputTitleContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))`
  align-self: center;
  width: 50%;
  min-width: 70vw;
  align-items: center;
  padding-top: 50px;


  @media (max-width: 768px) {
    width: 100%;
`;

export const StyledResultCardBox = styled(({ ...otherProps }) => <div {...otherProps} />)`
  margin-bottom: 20px;
`;
