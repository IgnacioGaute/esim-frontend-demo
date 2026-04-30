import { verifyPasswordCodeEndpoint } from '~/consts/verifyPasswordCode';
import useAxios from '~/hooks/useAxios';

interface Data {
  email: string;
  otpCode: string;
  newPassword: string;
}

const useVerifyPasswordCode = () => {
  const { requests } = useAxios();

  const verifyPasswordCode = async (data: Data) =>
    await requests({
      url: verifyPasswordCodeEndpoint,
      method: 'POST',
      data: { email: data.email, code: Number(data.otpCode) },
      headers: { 'Content-Type': 'application/json' },
    });

  return {
    verifyPasswordCode,
  };
};

export default useVerifyPasswordCode;
