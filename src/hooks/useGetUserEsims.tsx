import { useSession } from 'next-auth/react';
import React from 'react';
import { airtimeEsimByUserEndpoint } from '~/consts/airtimeEsimByUserEndpoint';
import useAxios from './useAxios';

const useGetUserEsims = () => {
  const [esimsData, setEsimsData] = React.useState<any>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);
  const { data: session } = useSession();
  const { requests } = useAxios();

  React.useEffect(() => {
    if (session) {
      setLoading(true);
      requests({
        method: 'GET',
        url: airtimeEsimByUserEndpoint,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.access_token}`,
        },
      })
        .then(res => {
          setEsimsData(res.data);
          return res.data;
        })
        .catch(error => {
          setError(error);
          console.log(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [session]);

  return {
    esimsData,
    loading,
    error,
  };
};

export default useGetUserEsims;
