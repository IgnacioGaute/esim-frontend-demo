import { Button } from '@mui/material';
import React, { useEffect, useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Loader } from '~/components/mui';
import { StyledFlexContainer } from '~/components/RegisterAccountForm/styles';
import { useTranslateSite, useUpdateUserProfile } from '~/hooks';
import { StyledUserInfoContent, StyledUserInput, StyledUserInputs } from '../../styles';
import { StyledEditProfileContainer } from './styles';

interface Props {
  userInfo: {
    name: string;
    surname: string;
    email: string;
    code_nro_phone: any;
    nro_phone: any;
  } | null;
}

const EditProfile: React.FC<Props> = ({ userInfo }) => {
  const { translate } = useTranslateSite();
  const { errors, handleSubmit, loading, onSubmit, register, setValue, watch } =
    useUpdateUserProfile({
      name: userInfo?.name,
      surname: userInfo?.surname,
      code_nro_phone: userInfo?.code_nro_phone,
      nro_phone: userInfo?.nro_phone,
    });

  const [phoneValue, setPhoneValue] = useState(userInfo?.code_nro_phone || '');

  // Observar cambios en el valor del teléfono desde el formulario
  const watchedPhoneCode = watch('code_nro_phone');

  // Sincronizar el estado local con el valor del formulario
  useEffect(() => {
    if (watchedPhoneCode && watchedPhoneCode !== phoneValue) {
      setPhoneValue(watchedPhoneCode);
    }
  }, [watchedPhoneCode]);

  const handlePhoneChange = (value: string, country: any) => {
    setPhoneValue(value);
    setValue('code_nro_phone', value, { shouldValidate: true });
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <StyledEditProfileContainer>
          <StyledUserInfoContent component="form" width="100%" onSubmit={handleSubmit(onSubmit)}>
            <StyledUserInputs>
              <StyledUserInput
                {...register('name', {
                  required: translate('user_dashboard.name_required'),
                  minLength: {
                    value: 4,
                    message: translate('user_dashboard.name_min_length'),
                  },
                  maxLength: {
                    value: 24,
                    message: translate('user_dashboard.name_max_length'),
                  },
                  pattern: {
                    value: /^[a-zA-Z -]+$/,
                    message: translate('user_dashboard.name_pattern'),
                  },
                })}
                label={translate('user_dashboard.name')}
                // value={userInfo?.name}
                helperText={errors.name ? errors.name.message : ''}
              />
              <StyledUserInput
                {...register('surname', {
                  required: translate('user_dashboard.last_name_required'),
                  minLength: {
                    value: 4,
                    message: translate('user_dashboard.last_name_min_length'),
                  },
                  maxLength: {
                    value: 24,
                    message: translate('user_dashboard.last_name_max_length'),
                  },
                  pattern: {
                    value: /^[a-zA-Z -]+$/,
                    message: translate('user_dashboard.last_name_pattern'),
                  },
                })}
                label={translate('user_dashboard.surname')}
                // value={userInfo?.surname}
                helperText={errors.surname ? errors.surname.message : ''}
              />
            </StyledUserInputs>
            {/* <StyledUserInput
              label={translate('user_dashboard.email')}
              value={userInfo?.email}
              fullWidth
              disabled
              InputProps={{
                readOnly: true,
              }}
              sx={{ marginTop: '20px' }}
              helperText={'You cant edit your email.'}
            /> */}
            <StyledUserInputs sx={{ marginTop: '20px' }}>
              {/* <StyledUserInput
                {...register('code_nro_phone', {
                  required: translate('register_user.phone_code_required'),
                  pattern: {
                    value: /^\+\d+$/,
                    message: translate('register_user.phone_code_pattern'),
                  },
                })}
                label={translate('user_dashboard.phone_code')}
                helperText={errors.code_nro_phone ? errors.code_nro_phone.message : ''}
              /> */}
              <StyledUserInput
                label={translate('user_dashboard.email')}
                value={userInfo?.email}
                fullWidth
                disabled
                InputProps={{
                  readOnly: true,
                }}
                // sx={{ marginTop: '20px' }}
                helperText={'You cant edit your email.'}
              />
            </StyledUserInputs>
            <StyledFlexContainer>
              <div style={{ flex: 2.5, flexDirection: 'row' }}>
                <PhoneInput
                  country={'us'}
                  value={phoneValue}
                  enableSearch={true}
                  disableDropdown={false}
                  placeholder={translate('phone_code')}
                  onChange={handlePhoneChange}
                  inputStyle={{ width: '100%', height: '55px', borderRadius: '10px' }}
                  disableCountryCode={false}
                />
                {errors.code_nro_phone && (
                  <p style={{ color: 'red' }}>{errors?.code_nro_phone?.message}</p>
                )}
              </div>
              <div style={{ flex: 2 }}>
                <StyledUserInput
                  {...register('nro_phone', {
                    required: translate('register_user.phone_required'),
                    minLength: {
                      value: 5,
                      message: translate('register_user.phone_min_length'),
                    },
                    maxLength: {
                      value: 24,
                      message: translate('register_user.phone_max_length'),
                    },
                    pattern: {
                      value: /^\d+$/,
                      message: translate('register_user.phone_pattern'),
                    },
                  })}
                  label={translate('user_dashboard.phone')}
                  helperText={errors.nro_phone ? errors.nro_phone.message : ''}
                />
              </div>
            </StyledFlexContainer>
            <Button
              fullWidth
              type="submit"
              sx={{
                backgroundColor: '#2874a6',
                color: 'white',
                borderRadius: '10px',
                ':hover': {
                  backgroundColor: '#4e8cff',
                },
              }}
            >
              {translate('user_dashboard.save_edit')}
            </Button>
          </StyledUserInfoContent>
        </StyledEditProfileContainer>
      )}
    </>
  );
};

export default EditProfile;
