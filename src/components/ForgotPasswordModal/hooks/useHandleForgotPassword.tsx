
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { useForgotPasswordModal, useNotification, useTranslateSite } from '~/hooks';
import { useCompleteForgotPassword, useSendEmailRecovery, useVerifyPasswordCode } from '.';

const useHandleForgotPassword = () => {
  const { handleModalIsOpen, isModalOpen } = useForgotPasswordModal();
  const [forgotStep, setForgotStep] = React.useState<number>(0);
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [requestsError, setRequestsError] = React.useState<any>(null);

  const { sendEmail } = useSendEmailRecovery();
  const { verifyPasswordCode } = useVerifyPasswordCode();
  const { completeForgotPassword } = useCompleteForgotPassword();

  const { notification } = useNotification();
  const { translate } = useTranslateSite('user_dashboard');

  const {
    handleSubmit,
    control,
    getValues,
    formState: { errors },
    reset,
  } = useForm({});

  const getFormState = () => getValues();

  const closeModal = () => {
    setForgotStep(0);
    setRequestsError(null);
    reset();
    handleModalIsOpen();
  };

  const onSubmit = async (data: any, e: any) => {
    e.preventDefault();
    setIsLoading(true);
    setRequestsError(null);

    if (forgotStep === 0) {
      sendEmail(data)
        .then(() => {
          notification(translate('send_email_notification_success'), { variant: 'success' });
          setForgotStep(1);
        })
        .catch((err: any) => {
          notification(translate('send_email_notification_error'), { variant: 'error' });
          setRequestsError(err?.response?.data || err?.data || err);
        })
        .finally(() => setIsLoading(false));

      return;
    }

    if (forgotStep === 1) {
      verifyPasswordCode(data)
        .then(() => {
          setForgotStep(2);
        })
        .catch((err: any) => {
          notification(translate('send_code_notification_error'), { variant: 'error' });
          setRequestsError(err?.response?.data || err?.data || err);
        })
        .finally(() => setIsLoading(false));

      return;
    }

    if (forgotStep === 2) {
      completeForgotPassword(data)
        .then(() => {
          notification(translate('update_info_notification_success'), { variant: 'success' });
          setForgotStep(0);
          reset();
          handleModalIsOpen(); 
        })
        .catch((err: any) => {
          const backend = err?.response?.data || err?.data || err;

          // ✅ muestra error real
          const msg =
            backend?.message ||
            translate('update_info_notification_error') ||
            'La contraseña no cumple los requisitos.';

          notification(msg, { variant: 'error' });

          // ✅ guarda para mostrar en StepNewPassword
          setRequestsError(backend);

          // ✅ NO cerrar modal, quedarse en step 2
          setForgotStep(2);
        })
        .finally(() => {
          setIsLoading(false);
        });

      return;
    }
  };

  return {
    handleSubmit,
    control,
    onSubmit,
    closeModal,     // ✅ export
    handleModalIsOpen,
    isModalOpen,
    errors,
    forgotStep,
    getFormState,
    isLoading,
    requestsError,  // ✅ export
    getValues,
  };
};

export default useHandleForgotPassword;
