'use client';
import { useSession } from 'next-auth/react';
import React from 'react';
import { airtimeEsimStatusEndpoint } from '~/consts/airtimeEsimStatusEndpoint';
import useAxios from './useAxios';
import useNotification from './useNotification';
import useTranslateSite from './useTranslateSite';

const useGetEsimStatus = (esimProviderId: string) => {
  const [esimStatus, setEsimStatus] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);
  const { data: session } = useSession();
  const { requests } = useAxios();
  const { notification } = useNotification();
  const { translate } = useTranslateSite('translate_notification');

  React.useEffect(() => {
    if (session && !esimStatus) {
      setLoading(true);
      requests({
        method: 'GET',
        url: airtimeEsimStatusEndpoint + esimProviderId,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.access_token}`,
        },
      })
        .then(res => {
          setEsimStatus(res.data);
          notification(translate('esim_status.notification1'), { variant: 'success' });

          return res.data;
        })
        .catch(error => {
          setError(error);
          notification(translate('esim_status.notification2'), { variant: 'error' });
          console.log(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [session]);

  return {
    esimStatus,
    loading,
    error,
  };
};

export default useGetEsimStatus;
