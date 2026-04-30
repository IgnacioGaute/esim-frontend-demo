import { airtimeSignUpEndpoint } from '~/consts/airtimeSignUpEndpoint';
import { useAxios } from './useAxios';

const useCreateAccount = () => {
  const { requests } = useAxios();

  const createUser = async (data: any) => {
    return requests({
      url: airtimeSignUpEndpoint,
      method: 'POST',
      data,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  };

  return { createUser };
};

export default useCreateAccount;
