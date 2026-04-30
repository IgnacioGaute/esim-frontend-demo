import styled from '@emotion/styled';
import { Button, Stack } from '@mui/material';
import Link from 'next/link';

export const StyledDownloadButtonsContainer = styled(({ ...otherProps }) => (
  <Stack {...otherProps} />
))``;

export const StyledDownloadButtons = styled(({ ...otherProps }) => <Stack {...otherProps} />)`
  font-family: 'Montserrat';
  flex-direction: row;
  gap: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const StyledDownloadButtonsText = styled(({ ...otherProps }) => <Stack {...otherProps} />)``;

export const StyledDownloadButtonAndroid = styled(({ ...otherProps }) => (
  <Button {...otherProps} />
))`
  font-family: 'Montserrat';
  text-decoration: none;
  height: 50px;
  width: 150px;
  background-color: #000;
  border: 1px solid #cccccc;
  color: #fff;
  font-size: 0.75rem;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  gap: 5px;

  :hover {
    background-color: gray;
    transition: background-color 0.3s ease;
  }

  @media (max-width: 768px) {
    width: 50%%;
  }
`;
export const StyledButtonLink = styled(({ ...otherProps }) => <Link href={''} {...otherProps} />)`
  text-decoration: none;

  @media (max-width: 768px) {
    width: 48%;
    display: flex;
    justify-content: center;
  }
`;

export const StyledDownloadButtonApple = styled(({ ...otherProps }) => <Button {...otherProps} />)`
  font-family: 'Montserrat';
  height: 50px;
  width: 150px;
  background-color: black;
  border: 1px solid lightgray;
  border-radius: 12px;
  font-size: 0.75rem;
  display: flex;
  gap: 5px;

  :hover {
    background-color: gray;
    transition: background-color 0.3s ease;
  }

  @media (max-width: 768px) {
    width: 50%%;
  }
`;
