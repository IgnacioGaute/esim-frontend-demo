'use client';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { InputAdornment, Stack } from '@mui/material';
import React from 'react';
import { useForgotPasswordModal, useLogin, useTranslateSite } from '~/hooks';
import ForgotPasswordModal from '../ForgotPasswordModal';
import Layout from '../Layout';
import { Loader, Text } from '../mui';
import { NavStyledLink } from '../NavPage/styles';
import PasswordInput from '../PasswordInput';
import {
  StyledButton,
  StyledButtonContainer,
  StyledForm,
  StyledFormContainer,
  StyledFormFooter,
  StyledFormLogin,
  StyledFormLogo,
  StyledRegisterLink,
  StyledTextField,
} from './styles';

const LoginForm: React.FC = () => {
  const { errors, handleSubmit, isLoading, onSubmit, register } = useLogin();
  const { translate } = useTranslateSite('login_form');
  const { handleModalIsOpen } = useForgotPasswordModal();

  return (
    <>
      {isLoading ? (
        <Stack width="100%" height="100vh" justifyContent="center" alignItems="center">
          <Loader />
        </Stack>
      ) : (
        <Layout>
          <ForgotPasswordModal />
          <StyledFormContainer>
            <StyledFormLogin>
              <h2>{translate('welcome_back')}</h2>
              <h3>{translate('enter_account_info')}</h3>
              <StyledForm onSubmit={handleSubmit(onSubmit)}>
                <StyledTextField
                  {...register('email', { required: translate('errors.email_required') })}
                  placeholder={translate('email_placeholder')}
                  variant="outlined"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlinedIcon />
                      </InputAdornment>
                    ),
                  }}
                  error={!!errors.email}
                  helperText={errors.email ? errors.email.message : ''}
                />
                <PasswordInput
                  {...register('password', { required: translate('errors.password_required') })}
                  placeholder={translate('password_placeholder')}
                  error={!!errors.password}
                  helperText={errors.password ? errors.password.message : ''}
                />
                <StyledButtonContainer>
                  <StyledButton type="submit">{translate('continue')}</StyledButton>
                  {/* <p style={{ textAlign: 'center' }}>{translate('continue_with')}</p>
                  <StyledGoogleButton type="button">{translate('google')}</StyledGoogleButton> */}
                </StyledButtonContainer>
                <StyledFormFooter>
                  <Text
                    fontSize="12px"
                    fontWeight="400"
                    textAlign="center"
                    color="#963CBD"
                    marginTop="10px"
                    onClick={handleModalIsOpen}
                    sx={{
                      textDecoration: 'none',
                      fontFamily: 'Montserrat',
                      color: '#007bff',
                      fontWeight: 'bold',
                      '&:hover': {
                        cursor: 'pointer',
                      },
                    }}
                  >
                    {translate('forgot_password')}
                  </Text>
                </StyledFormFooter>
                <StyledFormFooter>
                  <p>
                    {translate('accept_terms')}{' '}
                    <NavStyledLink href="/terms">{translate('terms_link')}</NavStyledLink>{' '}
                    {translate('and')}{' '}
                    <NavStyledLink href="/privacy">{translate('privacy_link')}</NavStyledLink>
                  </p>
                </StyledFormFooter>
                <StyledRegisterLink>
                  {translate('register_prompt')}{' '}
                  <NavStyledLink href="/register">{translate('here_link')}</NavStyledLink>
                </StyledRegisterLink>
              </StyledForm>
            </StyledFormLogin>
            <StyledFormLogo
              src="/images/c-with-blood-drop.png"
              alt="Logo"
              className="logo-principal"
            />
          </StyledFormContainer>
        </Layout>
      )}
      {/* {isCartOpen && <ShoppingCart />} */}
    </>
  );
};

export default LoginForm;
