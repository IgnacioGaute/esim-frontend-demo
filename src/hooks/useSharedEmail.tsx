'use client';
import { useSession } from 'next-auth/react';
import { useState } from 'react';
import { airtimeEsimSharedEndpoint } from '~/consts/airtimeEsimSharedEndpoint';
import useAxios from './useAxios';
import useNotification from './useNotification';
import useTranslateSite from './useTranslateSite';

const useSharedEmail = () => {
  const [sharedEmail, setSharedEmail] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);
  const { data: session } = useSession();
  const { requests } = useAxios();
  const { notification } = useNotification();
  const { translate } = useTranslateSite('translate_notification');

  const handleSharedEmal = async (referenceId: string, email: string) => {
    setLoading(true);
    return requests({
      method: 'POST',
      url: airtimeEsimSharedEndpoint,
      data: {
        providerReference: referenceId,
        email,
      },
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
    })
      .then(res => {
        setSharedEmail(res.data);
        notification(translate('shared_email.notification1'), { variant: 'success' });
        return res.data;
      })
      .catch(error => {
        setError(error);
        notification(translate('shared_email.notification1'), { variant: 'error' });
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    handleSharedEmal,
    sharedEmail,
    loading,
    error,
  };
};

export default useSharedEmail;
