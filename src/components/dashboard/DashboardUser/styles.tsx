import styled from '@emotion/styled';
import { Avatar, Button, TextField } from '@mui/material';
import { Box, Text } from '~/components/mui';

export const StyledUserInfoContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  width: 90%;
  height: 90%;
  align-items: start;
  justify-content: start;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    margin-top: 50px;
  }
`;

export const StyledTitleAndEditButtonContainer = styled(({ ...otherProps }) => (
  <Box {...otherProps} />
))`
  flex-direction: row;
  gap: 10px;
  justify-content: center;
  @media (max-width: 768px) {
    gap: 5px;
  }
`;

export const StyledUserInfoContent = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  align-items: start;
  gap: 30px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledUserInfoAvatar = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  align-items: center;
  justify-content: center;
`;

export const StyledAvatarAndNameContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  align-items: center;
  gap: 20px;
  @media (max-width: 768px) {
    gap: 10px;
  }
`;

export const StyledUserName = styled(({ ...otherProps }) => <Text {...otherProps} />)`
  font-size: 24px;
  font-weight: 500;
  color: #333;
  @media (max-width: 768px) {
    font-size: 1rem;
  }
`;

export const StyledAvatar = styled(({ ...otherProps }) => <Avatar {...otherProps} />)`
  @media (max-width: 768px) {
    width: 30px;
    height: 30px;
  }
`;

export const StyledUserInputs = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  flex-direction: row;
  gap: 40px;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 10px;
  }
`;

export const StyledUserInput = styled(TextField)`
  & .MuiInputBase-root {
    background-color: #f9f9f9;
  }
  & .MuiInputBase-input {
    color: #333;
  }
  & .MuiInputLabel-root {
    color: #2874a6;
  }
`;
export const StyledUserInfoHeader = styled(({ ...otherProps }) => <h1 {...otherProps} />)`
  text-align: start;
  font-size: 30px;

  @media (max-width: 768px) {
    font-size: 0.95rem;
  }
`;

export const StyledEditButton = styled(({ ...otherProps }) => <Button {...otherProps} />)`
  @media (max-width: 768px) {
    font-size: 0.75rem;
  }
`;

export const StyledUserButton = styled(({ ...otherProps }) => <button {...otherProps} />)`
  font-family: 'Montserrat';
  width: 300px;
  padding: 10px 20px;
  background-color: #dddd;
  color: #000;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  margin-top: 30px;
  margin-bottom: 30px;
`;

export const StyledContainerAviso = styled.div`
  background-color: #e1f5fe; /* Azul claro */
  padding: 20px;
  border-radius: 5px;
  color: #01579b; /* Texto en azul oscuro */
  font-family: Arial, sans-serif;
  font-size: 16px;
  text-align: left;

  a {
    color: #03a9f4; /* Azul intenso */
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;
