import { create } from 'zustand';

interface CompatibilityModalState {
  isCompatibilityModalOpen: boolean;
  dispatchIsCompatibilityModalOpen: (value: boolean) => void;
}

const useCompatibilityModalStore = create<CompatibilityModalState>()(set => ({
  isCompatibilityModalOpen: false,
  dispatchIsCompatibilityModalOpen: (value: boolean) =>
    set(() => ({ isCompatibilityModalOpen: value })),
}));

export default useCompatibilityModalStore;
