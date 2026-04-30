import { useSession } from 'next-auth/react';
import React from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { updateUserProfileEndpoint } from '~/consts/updateUserProfileEndpoint';
import useAxios from './useAxios';
import useNotification from './useNotification';
import useTranslateSite from './useTranslateSite';

interface UpdateProfileFormValues {
  name?: string;
  surname?: string;
  nro_phone?: string;
  code_nro_phone?: string;
}

const useUpdateUserProfile = (userInfo?: UpdateProfileFormValues) => {
  const { requests } = useAxios();
  const [loading, setLoading] = React.useState<boolean>(false);
  const { data: session } = useSession();
  const { notification } = useNotification();
  const { translate } = useTranslateSite('user_dashboard');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<UpdateProfileFormValues>({
    defaultValues: {
      ...userInfo,
    },
  });

  const onSubmit: SubmitHandler<UpdateProfileFormValues> = data => {
    setLoading(true);
    updateProfile(data)
      .then(res => {
        notification(translate('update_info_notification_success'), { variant: 'success' });
        console.log('datos actualizados');
        setTimeout(() => {
          window.location.reload();
        }, 300);
      })
      .catch(error => {
        notification(translate('update_info_notification_error'), {
          variant: 'error',
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const updateProfile = async (data: UpdateProfileFormValues) => {
    return await requests({
      method: 'PATCH',
      url: updateUserProfileEndpoint,
      data,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
    });
  };

  return {
    loading,
    updateProfile,
    register,
    handleSubmit,
    watch,
    errors,
    setValue,
    onSubmit,
  };
};

export default useUpdateUserProfile;
