import { create } from 'zustand';

interface ForgotPasswordState {
  isForgotPasswordModalOpen: boolean;
  dispatchIsForgotPasswordModalOpen: (value: boolean) => void;
}

const useForgotPasswordStore = create<ForgotPasswordState>()(set => ({
  isForgotPasswordModalOpen: false,
  dispatchIsForgotPasswordModalOpen: (value: boolean) =>
    set(() => ({ isForgotPasswordModalOpen: value })),
}));

export default useForgotPasswordStore;
