import { useSession } from 'next-auth/react';
import React from 'react';
import { airtimeEsimById } from '~/consts/airtimeEsimById';
import useAxios from './useAxios';

const useGetEsimById = (id: string) => {
  const [esimById, setEsimById] = React.useState<any>(null);
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);
  const { data: session } = useSession();
  const { requests } = useAxios();

  React.useEffect(() => {
    setLoading(true);
    requests({
      method: 'GET',
      url: airtimeEsimById + `${id}`,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.access_token}`,
      },
    })
      .then(res => {
        setEsimById(res.data);
        return res.data;
      })
      .catch(error => {
        setError(error);
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return {
    esimById,
    loading,
    error,
  };
};

export default useGetEsimById;
