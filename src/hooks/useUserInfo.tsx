'use client';
import { useSession } from 'next-auth/react';
import React from 'react';
import { userProfileEndpoint } from '~/consts/userProfileEndpoint';
import { useUserStore } from '~/stores';
import useAxios from './useAxios';

const useUserInfo = () => {
  const { data: session } = useSession();
  const [loading, setLoading] = React.useState<boolean>(false);
  const [error, setError] = React.useState<Error | null>(null);
  const { requests } = useAxios();
  const { user, dispatchUser } = useUserStore();

  React.useEffect(() => {
    if (!user && session) {
      setLoading(true);
      requests({
        method: 'GET',
        url: userProfileEndpoint,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.access_token}`,
        },
      })
        .then(res => dispatchUser(res.data))
        .catch(error => {
          setError(error);
          console.log(error);
        })
        .finally(() => setLoading(false));
    }
  }, [user, session]);

  return {
    userInfo: user,
    loading,
    error,
  };
};

export default useUserInfo;
