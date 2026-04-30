import { completeForgotPasswordEndpoint } from '~/consts/completeForgotPassword';
import useAxios from '~/hooks/useAxios';

interface Data {
  email: string;
  otpCode: string;
  newPassword: string;
  confirmPassword: string;
}

const useCompleteForgotPassword = () => {
  const { requests } = useAxios();

  const completeForgotPassword = async (data: Data) =>
    await requests({
      url: completeForgotPasswordEndpoint,
      method: 'POST',
      data: {
        email: data.email,
        code: Number(data.otpCode),
        password: data.newPassword,
        confirm_password: data.confirmPassword,
      },
      headers: { 'Content-Type': 'application/json' },
    });

  return {
    completeForgotPassword,
  };
};

export default useCompleteForgotPassword;
