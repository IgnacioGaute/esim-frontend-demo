import { Fab } from '@mui/material';
import { styled } from '@mui/material/styles';

export const WhatsAppButtonContainer = styled('div')`
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  position: fixed;
  bottom: 16px;
  right: 16px;
  z-index: 1000;

  @media (max-width: 768px) {
    bottom: 8px;
    right: 8px;
  }
`;

export const StyledFab = styled(Fab)`
  background-color: #25d366;
  color: #fff;

  &:hover {
    background-color: #1da851;
  }

  @media (max-width: 768px) {
    width: 56px;
    height: 56px;
  }
`;
