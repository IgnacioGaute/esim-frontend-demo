import styled from '@emotion/styled';
import { Box, Link } from '~/components/mui';
import Text from '~/components/mui/Text';

export const StyledResultCard = styled(Link)`
  font-family: 'Montserrat';
  width: 220px;
  border: 1px solid lightgray;
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.1s ease;
  display: flex;
  max-width: 280px; /* Limita el ancho máximo */
  height: auto;
  color: #000;
  text-decoration: none;
  flex-direction: column;
  align-items: center;
  padding: 0px 20px;
  cursor: pointer;

  :hover {
    transform: translateY(-10px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 368px) {
    width: 100%;
    padding: 0px;
  }
`;

export const StyledResultCardImage = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 260px;
  height: 240px;
  object-fit: cover;
  border-radius: 15px;
  bottom: 20px;

  @media (max-width: 368px) {
    width: 100%;
  }
`;

export const StyledResultCardImageFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
`;

export const StyledResultCardImageFlagContainer = styled(({ ...otherProps }) => (
  <Box {...otherProps} />
))`
  width: 60px;
  height: 60px;
  border: 2px solid white;
  border-radius: 50%;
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
export const StyledResultCardBox = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  width: 100%;
  margin-bottom: 10px;
  @media (max-width: 368px) {
    margin-bottom: 0px;
    margin: -10px 0px;
    padding: 10px 20px;
  }
`;
export const StyledResultCardPrice = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-family: 'Montserrat';
  font-size: 1.2rem;
  font-weight: bold;
`;
