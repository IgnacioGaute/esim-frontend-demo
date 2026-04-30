import { create } from 'zustand';

interface ExpressLoginState {
  isExpressLoginLoading: boolean;
  dispatchIsExpressLoginLoading: (value: boolean) => void;
}

const useExpressLoginStore = create<ExpressLoginState>()(set => ({
  isExpressLoginLoading: false,
  dispatchIsExpressLoginLoading: (value: boolean) => set(() => ({ isExpressLoginLoading: value })),
}));

export default useExpressLoginStore;
