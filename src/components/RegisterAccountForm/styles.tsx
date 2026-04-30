import styled from '@emotion/styled';
import {
  Box,
  Button as MuiButton,
  Checkbox as MuiCheckbox,
  TextField as MuiTextField,
} from '@mui/material';

export const StyledFormContainer = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: auto;
  margin: 0;

  @media (max-width: 768px) {
    margin-top: 20px;
  }
`;

export const StyledFormRegister = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  font-family: 'Montserrat', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  @media (max-width: 768px) {
    width: 100%;
  }

  h2,
  h3 {
    text-align: center;
  }

  form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 30%;
    gap: 10px;

    @media (max-width: 768px) {
      width: 90%;
    }
  }
`;

export const StyledTextField = styled(MuiTextField)`
  width: 100%;
  border-radius: 10px;

  & .MuiOutlinedInput-root {
    fieldset {
      border-radius: 10px;
    }
  }
`;

export const StyledButton = styled(MuiButton)`
  width: 400px;
  padding: 13px;
  border-radius: 15px;
  background-color: #2874a6;
  color: white;
  border: 1px solid white;
  &:hover {
    background-color: #1a5a7e;
  }

  @media (max-width: 768px) {
    width: 100%;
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

export const StyledCheckboxContainer = styled(({ ...otherProps }) => <div {...otherProps} />)`
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  font-size: 12px;
  a {
    color: #007bff;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const StyledCheckbox = styled(MuiCheckbox)`
  padding: 0 9px 0 0;
`;

export const StyledFlexContainer = styled.div`
  display: flex;
  gap: 1rem;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const StyledPhoneInput = styled.div`
  width: 50%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StyledPhoneTextField = styled(StyledTextField)`
  width: 50%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;
