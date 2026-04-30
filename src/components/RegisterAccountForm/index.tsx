'use client';
import { Stack } from '@mui/material';
import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { useTranslateSite } from '~/hooks';
import useRegisterForm from '~/hooks/useRegisterForm';
import Layout from '../Layout';
import { Loader } from '../mui';
import { NavStyledLink } from '../NavPage/styles';
import PasswordInput from '../PasswordInput';
import {
  StyledButton,
  StyledCheckbox,
  StyledCheckboxContainer,
  StyledFlexContainer,
  StyledFormContainer,
  StyledFormFooter,
  StyledFormRegister,
  StyledRegisterLink,
  StyledTextField,
} from './styles';

const RegisterAccount: React.FC = () => {
  const { translate } = useTranslateSite('register_user');
  const { register, handleSubmit, onSubmit, errors, isLoading } = useRegisterForm();

  return (
    <>
      {isLoading ? (
        <Stack width="100%" height="100vh" justifyContent="center" alignItems="center">
          <Loader />
        </Stack>
      ) : (
        <Layout>
          <StyledFormContainer>
            <StyledFormRegister>
              <h2>{translate('title')}</h2>
              <form onSubmit={handleSubmit(onSubmit)}>
                <StyledTextField
                  {...register('firstName', {
                    required: translate('name_required'),
                    minLength: {
                      value: 4,
                      message: translate('name_min_length'),
                    },
                    maxLength: {
                      value: 24,
                      message: translate('name_max_length'),
                    },
                    pattern: {
                      value: /^[a-zA-Z -]+$/,
                      message: translate('name_pattern'),
                    },
                  })}
                  placeholder={translate('first_name')}
                  variant="outlined"
                  fullWidth
                  error={!!errors.firstName}
                  helperText={errors.firstName ? errors?.firstName?.message : ''}
                />
                <StyledTextField
                  {...register('lastName', {
                    required: translate('last_name_required'),
                    minLength: {
                      value: 4,
                      message: translate('last_name_min_length'),
                    },
                    maxLength: {
                      value: 24,
                      message: translate('last_name_max_length'),
                    },
                    pattern: {
                      value: /^[a-zA-Z -]+$/,
                      message: translate('last_name_pattern'),
                    },
                  })}
                  placeholder={translate('last_name')}
                  variant="outlined"
                  fullWidth
                  error={!!errors.lastName}
                  helperText={errors.lastName ? errors?.lastName?.message : ''}
                />
                <StyledTextField
                  {...register('email', {
                    required: translate('email_required'),
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: translate('email_pattern'),
                    },
                  })}
                  placeholder={translate('email')}
                  variant="outlined"
                  fullWidth
                  error={!!errors.email}
                  helperText={errors.email ? errors?.email?.message : ''}
                />

                <StyledFlexContainer>
                  <div style={{ flex: 2.5, flexDirection: 'row' }}>
                    <PhoneInput
                      country={'us'}
                      enableSearch={true}
                      disableDropdown={false}
                      placeholder={translate('phone_code')}
                      inputProps={{
                        ...register('code_nro_phone', {
                          required: translate('phone_code_required'),
                        }),
                      }}
                      inputStyle={{ width: '100%', height: '55px', borderRadius: '10px' }}
                      disableCountryCode={false}
                    />
                    {errors.code_nro_phone && (
                      <p style={{ color: 'red' }}>{errors?.code_nro_phone?.message}</p>
                    )}
                  </div>
                  <div style={{ flex: 2 }}>
                    <StyledTextField
                      {...register('phone', {
                        required: translate('phone_required'),
                        pattern: {
                          value: /^[0-9]+$/,
                          message: translate('phone_pattern'),
                        },
                      })}
                      placeholder={translate('phone')}
                      variant="outlined"
                      fullWidth
                      error={!!errors.phone}
                      helperText={errors.phone ? errors?.phone?.message : ''}
                    />
                  </div>
                </StyledFlexContainer>

                <PasswordInput
                  {...register('password', {
                    required: translate('password_required'),
                    minLength: {
                      value: 8,
                      message: translate('password_min_length'),
                    },
                  })}
                  placeholder={translate('password')}
                  error={!!errors.password}
                  showStartAdornment={false}
                  helperText={errors.password ? errors?.password?.message : ''}
                />
                <PasswordInput
                  {...register('confirmPassword', {
                    required: translate('confirm_password_required'),
                    validate: value =>
                      value ===
                        (document.querySelector('input[name="password"]') as HTMLInputElement)
                          ?.value || translate('password_match'),
                  })}
                  placeholder={translate('confirm_password')}
                  error={!!errors.confirmPassword}
                  showStartAdornment={false}
                  helperText={errors.confirmPassword ? errors?.confirmPassword?.message : ''}
                />
                <StyledCheckboxContainer>
                  <StyledCheckbox
                    {...register('agreeToPolicy', {
                      required: translate('agree_to_policy'),
                    })}
                  />
                  <label>
                    {translate('privacy_policy')}{' '}
                    <NavStyledLink href="/privacy">
                      {translate('privacy_policy_link')}
                    </NavStyledLink>
                  </label>
                </StyledCheckboxContainer>
                {errors.agreeToPolicy && (
                  <p style={{ color: 'red' }}>{errors?.agreeToPolicy?.message}</p>
                )}
                <StyledButton type="submit">{translate('create_account')}</StyledButton>
                <StyledFormFooter>
                  <StyledRegisterLink>
                    {translate('already_have_account')}{' '}
                    <NavStyledLink href="/login">{translate('login_here')}</NavStyledLink>
                  </StyledRegisterLink>
                </StyledFormFooter>
              </form>
            </StyledFormRegister>
          </StyledFormContainer>
        </Layout>
      )}
    </>
  );
};

export default RegisterAccount;
