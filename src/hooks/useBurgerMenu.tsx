import { useBurgerMenuStore } from '~/stores';

const useBurgerMenu = () => {
  const { isBurgerMenuOpen, dispatchIsIsBurgerMenuOpen } = useBurgerMenuStore();

  const handleOpenBurgerMenu = () => dispatchIsIsBurgerMenuOpen(true);
  const handleCloseBurgerMenu = () => dispatchIsIsBurgerMenuOpen(false);

  return {
    handleCloseBurgerMenu,
    handleOpenBurgerMenu,
    isBurgerMenuOpen,
  };
};

export default useBurgerMenu;
