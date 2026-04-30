'use client';
import CloseIcon from '@mui/icons-material/Close';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import { IconButton, InputAdornment } from '@mui/material';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Box, Loader, Modal, Text } from '~/components/mui';
import { useSharedEmail, useTranslateSite } from '~/hooks';
import { StyledButton, StyledTextField } from './styles';

interface Props {
  openModal: boolean;
  handleClose: () => void;
  providerReferenceId?: string;
}

const DashboardEsimSharedModal: React.FC<Props> = ({
  handleClose,
  openModal,
  providerReferenceId,
}) => {
  const { handleSharedEmal, sharedEmail, loading } = useSharedEmail();
  const { translate } = useTranslateSite();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit: SubmitHandler<any> = async (data, e: any) => {
    await handleSharedEmal(providerReferenceId as string, data.email).then(() => {
      handleClose();
      reset();
    });
  };

  return (
    <Modal open={openModal} onClose={handleClose} width="40%" height="70%">
      <>
        <Box>
          <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        {loading ? (
          <Loader />
        ) : (
          <Box gap="10px" component="form" onSubmit={handleSubmit(onSubmit)}>
            <Box gap="30px" justifyContent="space-between">
              <Text fontSize="1.355rem" fontWeight="600" textAlign="center">
                {translate('user_dashboard.esim_card.shared_esim.title')}
              </Text>
              <div>
                <Text fontSize="1rem" fontWeight="400" textAlign="center" mb={1}>
                  {translate('user_dashboard.esim_card.shared_esim.desp')}
                </Text>
                <Text fontSize="0.9rem" fontWeight="400" textAlign="center">
                  {translate('user_dashboard.esim_card.shared_esim.desp2')}
                </Text>
              </div>
              <StyledTextField
                {...register('email', {
                  required: translate('user_dashboard.esim_card.shared_esim.email_required'),
                })}
                placeholder={translate('user_dashboard.esim_card.shared_esim.email_ingress')}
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
                helperText={errors.email ? <> {errors.email.message}</> : ''}
              />

              <StyledButton type="submit">
                {translate('user_dashboard.esim_card.shared_esim.shared_button')}
              </StyledButton>
              <Text fontSize="0.8rem" fontWeight="400" textAlign="center">
                {translate('user_dashboard.esim_card.shared_esim.note')}
              </Text>
            </Box>
          </Box>
        )}
      </>
    </Modal>
  );
};

export default DashboardEsimSharedModal;
