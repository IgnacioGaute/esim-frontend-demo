'use client';
import { useSession } from 'next-auth/react';
import React from 'react';
import { airtimeEsimInstallationEndpoint } from '~/consts/airtimeEsimInstallationEndpoint';
import useAxios from './useAxios';
import useNotification from './useNotification';
import useTranslateSite from './useTranslateSite';

const useGetEsimInstallation = (referenceId: string) => {
  const [esimInstallation, setEsimInstallation] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);
  const { data: session } = useSession();
  const { requests } = useAxios();
  const { notification } = useNotification();
  const { translate } = useTranslateSite('translate_notification');

  React.useEffect(() => {
    if (session && !esimInstallation) {
      setLoading(true);
      requests({
        method: 'GET',
        url: airtimeEsimInstallationEndpoint + `${referenceId}`,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.access_token}`,
        },
      })
        .then(res => {
          setEsimInstallation(res.data);
          notification(translate('esim_installation.notification1'), { variant: 'success' });
          return res.data;
        })
        .catch(error => {
          setError(error);
          notification(translate('esim_installation.notification2'), { variant: 'error' });
          console.log(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [session]);

  return {
    esimInstallation,
    loading,
    error,
  };
};

export default useGetEsimInstallation;
