import { emailPasswordRecoveryEndpoint } from '~/consts/sendEmailPasswordRecovery';
import useAxios from '~/hooks/useAxios';

const useSendEmailRecovery = () => {
  const { requests } = useAxios();

  const sendEmail = async (data: { email: string }) =>
    await requests({
      url: emailPasswordRecoveryEndpoint,
      method: 'POST',
      data: { email: data.email },
      headers: { 'Content-Type': 'application/json' },
    });
  return {
    sendEmail,
  };
};

export default useSendEmailRecovery;
