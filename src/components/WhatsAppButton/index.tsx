import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import React from 'react';
import { StyledFab, WhatsAppButtonContainer } from './styles';

const WhatsAppButton: React.FC = () => {
  const handleClick = () => {
    window.location.href = 'https://wa.me/56936042388';
  };

  return (
    <WhatsAppButtonContainer>
      <StyledFab onClick={handleClick}>
        <WhatsAppIcon />
      </StyledFab>
    </WhatsAppButtonContainer>
  );
};

export default WhatsAppButton;
