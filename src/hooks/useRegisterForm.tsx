'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import useCreateAccount from './useCreateAccount';
import useTranslateSite from './useTranslateSite';

type FormValues = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  code_nro_phone: string;
  password: string;
  confirmPassword: string;
  agreeToPolicy: boolean;
};

const useRegisterForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>();
  const { createUser } = useCreateAccount();
  const router = useRouter();
  const password = watch('password');
  const { translate } = useTranslateSite('translate_notification');
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<FormValues> = data => {
    setIsLoading(true);
    createUser({
      name: data.firstName,
      surname: data.lastName,
      email: data.email.toLowerCase(),
      password: data.password,
      code_nro_phone: data.code_nro_phone,
      nro_phone: data.phone,
    })
      .then(() => {
        Swal.fire({
          icon: 'success',
          title: translate('register_form.notification1'),
          text: translate('register_form.notification2'),
        });

        router.push('/login');
      })
      .catch(error => {
        const errorMessage = error.response.data.errs.message[0].replaceAll(' ', '_');
        const translatedMessage = translate(`register_form.${errorMessage}`);

        const isTranslated =
          translatedMessage !== `translate_notification.register_form.${errorMessage}`
            ? translatedMessage
            : '';
        Swal.fire({
          icon: 'error',
          title: translate('register_form.notification3'),
          text: translate('register_form.notification4') + ' ' + isTranslated,
        });
      })
      .finally(() => setIsLoading(false));
  };

  return {
    register,
    handleSubmit,
    onSubmit,
    errors,
    password,
    isLoading,
  };
};

export default useRegisterForm;
