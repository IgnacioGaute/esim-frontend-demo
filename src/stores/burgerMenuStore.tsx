import { create } from 'zustand';

interface BurgerMenuState {
  isBurgerMenuOpen: boolean;
  dispatchIsIsBurgerMenuOpen: (value: boolean) => void;
}

const useBurgerMenuStore = create<BurgerMenuState>()(set => ({
  isBurgerMenuOpen: false,
  dispatchIsIsBurgerMenuOpen: (value: boolean) => set(() => ({ isBurgerMenuOpen: value })),
}));

export default useBurgerMenuStore;
