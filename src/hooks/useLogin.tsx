'use client';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import useNotification from './useNotification';
import useTranslateSite from './useTranslateSite';

type FormValues = {
  email: string;
  password: string;
};

const useLogin = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();
  const { notification } = useNotification();
  const router = useRouter();
  const { translate } = useTranslateSite('translate_notification');

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  const onSubmit: SubmitHandler<FormValues> = (data, e: any) => {
    e.preventDefault();
    setIsLoading(true);
    signIn('credentials', {
      redirect: false,
      email: data.email.toLowerCase(),
      password: data.password,
    })
      .then(res => {
        if (res?.status === 401 || res?.status === 404) {
          notification(translate('login.notification3'), { variant: 'error' });
        } else {
          router.replace('/');
          return notification(translate('login.notification1'), { variant: 'success' });
        }
      })
      .catch(() => {
        notification(translate('login.notification2'), { variant: 'error' });
      })
      .finally(() => setIsLoading(false));
  };

  return {
    isLoading,
    register,
    handleSubmit,
    onSubmit,
    errors,
  };
};

export default useLogin;
