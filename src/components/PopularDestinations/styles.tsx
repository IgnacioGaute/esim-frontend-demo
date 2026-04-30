import styled from '@emotion/styled';
import { Box } from '../mui';

export const StyledPopularContainer = styled(({ ...otherProps }) => (
  <Box component="section" {...otherProps} />
))`
  font-family: 'Montserrat', sans-serif;
  justify-content: center;
  gap: 25px;
  text-align: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;

    // position: static;
  }
`;

export const StyledCountriesPopularContainer = styled(({ ...otherProps }) => (
  <Box {...otherProps} />
))`
  font-family: 'Montserrat', sans-serif;
  justify-content: center;
  gap: 25px;
  flex-direction: row;
  width: 100%;
  flex-wrap: wrap;
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const StyledPopularHeading = styled(({ ...otherProps }) => <h2 {...otherProps} />)`
  text-align: center;
  font-size: 30px;
  width: 100%;
  margin-bottom: 10px;
`;

export const StyledPopularDescription = styled(({ ...otherProps }) => <p {...otherProps} />)`
  text-align: center;
  font-size: 16px;
  width: 100%;
  margin: 0;
`;

export const StyledPopularCountryCard = styled(({ ...otherProps }) => <a {...otherProps} />)`
  display: flex;
  align-items: center;
  border: 1px solid lightgray;
  text-decoration: none;
  color: #000;
  justify-content: center;
  width: calc(50% - 20px);
  max-width: 300px;
  border-radius: 20px;
  height: 150px;
  transition: background-color 0.3s, border 0.3s;
  width: calc(50% - 40px);
  text-align: left;

  &:hover {
    background-color: #f0f0f0;
    border: 1px solid #000;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledPopularFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  margin-left: 20px;
  margin-right: 20px;
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 50%;

  @media (max-width: 768px) {
    margin-left: 20px;
    margin-bottom: 10px;
  }
`;

export const StyledPopularCountryInfo = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
  @media (max-width: 768px) {
    margin-left: 0;
  }
`;

export const StyledPopularCountryName = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-size: 20px;
  margin: 0;
  font-weight: bold;
`;

export const StyledPopularCountryP = styled(({ ...otherProps }) => <p {...otherProps} />)`
  margin: 0;
`;

export const StyledPopularCountryPrice = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-size: 16px;
  margin: 0;
  color: gray;
`;
