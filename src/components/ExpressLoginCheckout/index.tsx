'use client';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Divider, InputAdornment, Stack } from '@mui/material';
import React from 'react';
import { useForgotPasswordModal, useLogin, useMediaQuery, useTranslateSite } from '~/hooks';
import useExpressLoginStore from '~/stores/expressLoginStore';
import ForgotPasswordModal from '../ForgotPasswordModal';
import Layout from '../Layout';
import { Loader, Text } from '../mui';
import { NavStyledLink } from '../NavPage/styles';
import { ContinueWithEmail } from './components';
import {
  StyledButton,
  StyledButtonContainer,
  StyledDividersContainer,
  StyledExpressFormContainer,
  StyledForm,
  StyledFormContainer,
  StyledFormFooter,
  StyledFormLogin,
  StyledRegisterLink,
  StyledText,
  StyledTextField,
} from './styles';

const ExpressLoginCheckout: React.FC = () => {
  const { errors, handleSubmit, isLoading, onSubmit, register } = useLogin();
  const { translate } = useTranslateSite('');
  const { handleModalIsOpen } = useForgotPasswordModal();
  const { isExpressLoginLoading } = useExpressLoginStore();

  const matches792 = useMediaQuery('(max-width: 792px)');
  const matches796 = useMediaQuery('(max-width: 1055px)');

  const shouldApplyNormalWhiteSpace = matches792 || matches796;

  return (
    <>
      {isLoading || isExpressLoginLoading ? (
        <Stack width="100%" height="100vh" justifyContent="center" alignItems="center">
          <Loader />
        </Stack>
      ) : (
        <Layout>
          <ForgotPasswordModal />
          <StyledFormContainer>
            <StyledFormLogin>
              <StyledForm onSubmit={handleSubmit(onSubmit)}>
                <StyledText
                  textAlign="center"
                  fontSize="1.8rem"
                  fontWeight="700"
                  color="#2874a6"
                  whiteSpace={shouldApplyNormalWhiteSpace ? 'normal' : 'nowrap'}
                >
                  {translate('express_login.sign_in_title')}
                </StyledText>

                <StyledText
                  textAlign="center"
                  fontSize="1.20rem"
                  fontWeight="600"
                  whiteSpace={shouldApplyNormalWhiteSpace ? 'normal' : 'nowrap'}
                >
                  {translate('express_login.sign_in_title2')}
                </StyledText>
                <StyledTextField
                  {...register('email', {
                    required: translate('login_form.errors.email_required'),
                  })}
                  placeholder={translate('login_form.email_placeholder')}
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
                <StyledTextField
                  {...register('password', {
                    required: translate('login_form.errors.password_required'),
                  })}
                  type="password"
                  placeholder={translate('login_form.password_placeholder')}
                  variant="outlined"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon />
                      </InputAdornment>
                    ),
                  }}
                  error={!!errors.password}
                  helperText={errors.password ? errors.password.message : ''}
                />
                <StyledButtonContainer>
                  <StyledButton type="submit">{translate('continue')}</StyledButton>
                </StyledButtonContainer>
                <StyledFormFooter>
                  <Text
                    fontSize="12px"
                    fontWeight="400"
                    textAlign="center"
                    color="#963CBD"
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
                    {translate('login_form.forgot_password')}
                  </Text>
                </StyledFormFooter>
                <StyledFormFooter>
                  <p style={{ margin: '0px' }}>
                    {translate('login_form.accept_terms')}{' '}
                    <NavStyledLink href="/terms">
                      {translate('login_form.terms_link')}
                    </NavStyledLink>{' '}
                    {translate('login_form.and')}{' '}
                    <NavStyledLink href="/privacy">
                      {translate('login_form.privacy_link')}
                    </NavStyledLink>
                  </p>
                </StyledFormFooter>
                <StyledRegisterLink>
                  {translate('login_form.register_prompt')}{' '}
                  <NavStyledLink href="/register">
                    {translate('login_form.here_link')}
                  </NavStyledLink>
                </StyledRegisterLink>
              </StyledForm>
            </StyledFormLogin>

            <StyledDividersContainer>
              <Divider
                orientation={shouldApplyNormalWhiteSpace ? 'horizontal' : 'vertical'}
                sx={{
                  width: shouldApplyNormalWhiteSpace ? '50%' : '',
                  height: '50%',
                }}
              />
              <Text textAlign="center"> {translate('express_login.or')} </Text>
              <Divider
                orientation={shouldApplyNormalWhiteSpace ? 'horizontal' : 'vertical'}
                sx={{
                  width: shouldApplyNormalWhiteSpace ? '50%' : '',
                  height: '50%',
                }}
              />
            </StyledDividersContainer>
            <StyledExpressFormContainer>
              <ContinueWithEmail translate={translate} />
            </StyledExpressFormContainer>
          </StyledFormContainer>
        </Layout>
      )}
    </>
  );
};

export default ExpressLoginCheckout;
