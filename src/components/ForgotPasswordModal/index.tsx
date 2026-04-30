
'use client';

import CloseIcon from '@mui/icons-material/Close';
import { IconButton } from '@mui/material';
import { Box, Loader, Modal } from '..';
import { StepEmail, StepNewPassword, StepOtpCode } from './components';
import { useHandleForgotPassword } from './hooks';

const ForgotPasswordModal = () => {
  const {
    handleSubmit,
    control,
    onSubmit,
    closeModal,
    isModalOpen,
    forgotStep,
    getFormState,
    isLoading,
    getValues,
    requestsError,
  } = useHandleForgotPassword();

  return (
    <Modal open={isModalOpen} onClose={closeModal}>
      <>
        <Box>
          <IconButton sx={{ alignSelf: 'flex-end' }} onClick={closeModal}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box width="100%" height="100%" justifyContent="space-around" alignItems="center">
          {isLoading ? (
            <Loader />
          ) : (
            <>
              {forgotStep === 0 && <StepEmail control={control} onSubmit={handleSubmit(onSubmit)} />}

              {forgotStep === 1 && (
                <StepOtpCode
                  control={control}
                  onSubmit={handleSubmit(onSubmit)}
                  email={getFormState().email}
                />
              )}

              {forgotStep === 2 && (
                <StepNewPassword
                  getValues={getValues}
                  control={control}
                  onSubmit={handleSubmit(onSubmit)}
                />
              )}
            </>
          )}
        </Box>
      </>
    </Modal>
  );
};

export default ForgotPasswordModal;
