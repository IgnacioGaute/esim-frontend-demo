import { useSession } from 'next-auth/react';
import React from 'react';

const useAuthMenuButton = () => {
  const { data: session } = useSession();

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSplitName = () => {
    const name = session?.user?.name || '';
    return name.split(' ');
  };

  return {
    open,
    anchorEl,
    handleClose,
    handleClick,
    handleSplitName,
  };
};

export default useAuthMenuButton;
