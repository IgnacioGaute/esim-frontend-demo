import styled from '@emotion/styled';
import { Button as MuiButton, TextField as MuiTextField } from '@mui/material';
import { Box } from '../mui';

export const StyledFormContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  height: 100%;
  flex-direction: row;
  @media (max-width: 768px) {
    align-items: start;
    width: 100%;
    margin-top: 20px;
  }
`;

export const StyledFormLogin = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  align-items: center;
  gap: 20px;
  width: 50%;
  @media (max-width: 768px) {
    width: 100%;
  }

  h2,
  h3 {
    text-align: center;
    margin-left: 0;
  }
`;

export const StyledForm = styled(({ ...otherProps }) => <Box component="form" {...otherProps} />)`
  align-items: center;
  width: 70%;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledFormLogo = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: 400px;
  height: auto;
  object-fit: contain;
  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledTextField = styled(MuiTextField)`
  margin-bottom: 20px;
  width: 100%;
  border-radius: 10px;

  & .MuiOutlinedInput-root {
    fieldset {
      border-radius: 10px;
    }
  }
`;

export const StyledButtonContainer = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 10px;
`;

export const StyledButton = styled(MuiButton)`
  margin-top: 20px;
  width: 76%;
  padding: 13px;
  border-radius: 15px;
  background-color: #2874a6;
  color: white;
  border: 1px solid white;
  &:hover {
    background-color: #1a5a7e;
  }
  @media (max-width: 768px) {
    width: 80%;
  }
`;

export const StyledGoogleButton = styled(MuiButton)`
  width: 76%;
  padding: 13px;
  border-radius: 10px;
  background-color: white;
  color: black;
  border: 1px solid black;
  &:hover {
    background-color: #f0f0f0;
  }
`;

export const StyledFormFooter = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  text-align: center;

  a {
    color: #007bff;
  }
`;

export const StyledRegisterLink = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-size: 12px;
  text-align: center;
  a {
    color: #007bff;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;
