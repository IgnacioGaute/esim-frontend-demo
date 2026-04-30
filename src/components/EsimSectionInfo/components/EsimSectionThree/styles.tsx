import styled from '@emotion/styled';
import Link from 'next/link';
import { Box } from '~/components/mui';

export const StyledContainerSectionThree = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;
  font-family: 'Montserrat', sans-serif;
  @media (max-width: 868px) {
    flex-direction: column;
  }

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StyledContainerSectionText = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  color: #283073;
  font-family: 'Montserrat', sans-serif;

  @media (max-width: 768px) {
    align-items: flex-start;
  }
`;

export const StyledContainerSectionTitle = styled(({ ...otherProps }) => <h2 {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  width: 350px;
  font-size: 1.5em;

  @media (max-width: 768px) {
    width: 200px;
    font-size: 1em;
  }
`;

export const StyledContainerSectionContainer = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  font-size: 0.8em;

  @media (max-width: 768px) {
    font-size: 1em;
  }
`;

export const StyledContainerSectionLink = styled(({ ...otherProps }) => (
  <Link href="" {...otherProps} />
))`
  font-family: 'Montserrat', sans-serif;
  text-decoration: none;

  @media (max-width: 768px) {
    align-self: center;
  }
`;

export const StyledContainerSectionButton = styled(({ ...otherProps }) => (
  <button {...otherProps} />
))`
  font-family: 'Montserrat', sans-serif;
  width: 150px;
  padding: 10px 20px;
  background-color: #2874a6;
  color: white;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-size: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;

  &:hover {
    background-color: #4e8cff;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 8px 16px;
  }
`;

export const StyledContainerSectionThreeImage = styled(({ ...otherProps }) => (
  <img {...otherProps} />
))`
  width: 50%;
  background-image: url('images/esim_section_images/fondo-degrades-03.webp');
  background-repeat: no-repeat;

  @media (max-width: 768px) {
    width: 100%;
  }
`;
