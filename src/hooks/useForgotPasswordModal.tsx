import { useForgotPasswordStore } from '~/stores';

const useForgotPasswordModal = () => {
  const { isForgotPasswordModalOpen, dispatchIsForgotPasswordModalOpen } = useForgotPasswordStore();

  const handleModalIsOpen = () => dispatchIsForgotPasswordModalOpen(!isForgotPasswordModalOpen);

  return {
    isModalOpen: isForgotPasswordModalOpen,
    handleModalIsOpen,
  };
};

export default useForgotPasswordModal;
