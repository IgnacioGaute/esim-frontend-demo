import { useCompatibilityModalStore } from '~/stores';

const useCompatibilityModal = () => {
  const { dispatchIsCompatibilityModalOpen, isCompatibilityModalOpen } =
    useCompatibilityModalStore();

  const handleCompatibilityModalOpen = () => dispatchIsCompatibilityModalOpen(true);
  const handleCompatibilityModalClose = () => dispatchIsCompatibilityModalOpen(false);

  return {
    isCompatibilityModalOpen,
    handleCompatibilityModalOpen,
    handleCompatibilityModalClose,
  };
};

export default useCompatibilityModal;
