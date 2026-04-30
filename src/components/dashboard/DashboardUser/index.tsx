'use client';

import { Box, Stack } from '@mui/material';
import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { Loader } from '~/components/mui';
import { StyledFlexContainer } from '~/components/RegisterAccountForm/styles';
import { useTranslateSite, useUserInfo } from '~/hooks';
import { EditProfile } from './components';
import {
  StyledAvatar,
  StyledAvatarAndNameContainer,
  StyledEditButton,
  StyledTitleAndEditButtonContainer,
  StyledUserInfoAvatar,
  StyledUserInfoContainer,
  StyledUserInfoContent,
  StyledUserInfoHeader,
  StyledUserInput,
  StyledUserInputs,
  StyledUserName,
} from './styles';

const DashboardUser: React.FC = () => {
  const { translate } = useTranslateSite();
  const { loading, userInfo } = useUserInfo();

  const [isEditProfile, setIsEditProfile] = React.useState<boolean>(false);
  const handleEditProfile = () => setIsEditProfile(prev => !prev);

  return (
    <>
      {loading ? (
        <Stack width="100%" height="100%" justifyContent="center" alignItems="center">
          <Loader />
        </Stack>
      ) : (
        <StyledUserInfoContainer>
          <StyledTitleAndEditButtonContainer>
            <StyledUserInfoHeader>
              {isEditProfile
                ? translate('user_dashboard.edit_info')
                : translate('user_dashboard.account_info')}
            </StyledUserInfoHeader>
            <StyledEditButton onClick={handleEditProfile}>
              {isEditProfile
                ? translate('user_dashboard.cancel_edit')
                : translate('user_dashboard.button_edit')}
            </StyledEditButton>
          </StyledTitleAndEditButtonContainer>

          {isEditProfile ? (
            <EditProfile userInfo={userInfo} />
          ) : (
            <>
              <StyledUserInfoContent>
                <StyledAvatarAndNameContainer>
                  <StyledUserInfoAvatar>
                    <StyledAvatar />
                  </StyledUserInfoAvatar>
                  <StyledUserName>{`${userInfo?.name} ${userInfo?.surname}`}</StyledUserName>
                </StyledAvatarAndNameContainer>

                <StyledUserInputs>
                  <StyledUserInput
                    label={translate('user_dashboard.name')}
                    value={userInfo?.name}
                    disabled
                    InputProps={{ readOnly: true }}
                  />
                  <StyledUserInput
                    label={translate('user_dashboard.surname')}
                    value={userInfo?.surname}
                    disabled
                    InputProps={{ readOnly: true }}
                  />
                </StyledUserInputs>

                <StyledUserInputs sx={{ marginTop: '20px' }}>
                  <StyledUserInput
                    label={translate('user_dashboard.email')}
                    value={userInfo?.email}
                    fullWidth
                    disabled
                    InputProps={{ readOnly: true }}
                  />
                </StyledUserInputs>

                <div>
                  <p style={{ margin: 0, marginBottom: 12 }}>{translate('user_dashboard.phone')}</p>

                  <StyledFlexContainer style={{ alignItems: 'flex-start', gap: 16 }}>
                    {/* Columna: País */}
                    <div style={{ flex: 2.5 }}>
                      {/* Label con el mismo estilo que MUI */}
                      <Box
                        sx={{
                          display: 'block',
                          fontSize: 12,
                          color: '#2874a6',
                          ml: 0.5,
                          mb: 0.75,
                        }}
                      >
                        {'País'}
                      </Box>

                      <PhoneInput
                        country="us"
                        value={userInfo?.code_nro_phone}
                        enableSearch
                        disabled
                        specialLabel="" // desactiva label interno de la librería
                        searchPlaceholder="País"
                        inputStyle={{ width: '100%', height: '55px', borderRadius: '10px' }}
                        disableCountryCode={false}
                      />
                    </div>

                    {/* Columna: Número */}
                    <div style={{ flex: 2 }}>
                      <StyledUserInput
                        value={userInfo?.nro_phone}
                        disabled
                        InputProps={{ readOnly: true }}
                        // alineación vertical con el selector (altura del label)
                        sx={{ mt: '23px' }}
                      />
                    </div>
                  </StyledFlexContainer>
                </div>
              </StyledUserInfoContent>
            </>
          )}
        </StyledUserInfoContainer>
      )}
    </>
  );
};

export default DashboardUser;
