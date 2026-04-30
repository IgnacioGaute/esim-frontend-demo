import { create } from 'zustand';

interface User {
  email: string;
  name: string;
  surname: string;
  nro_phone: string;
  code_nro_phone: string;
}

interface UserState {
  user: User | null;
  dispatchUser: (user: User) => void;
}

const useUserStore = create<UserState>()(set => ({
  user: null,
  dispatchUser: (user: User) => set(() => ({ user })),
}));

export default useUserStore;
