'use client';
import { ModalProps, Modal as MuiModal } from '@mui/material';
import React from 'react';
import { StyledModalContainer } from './styles';

interface Props extends ModalProps {
  width?: string;
  height?: string;
}

const Modal: React.FC<Props> = ({ children, width = '50%', height = '80%', ...props }) => {
  return (
    <MuiModal {...props}>
      <StyledModalContainer width={width} height={height}>
        {children}
      </StyledModalContainer>
    </MuiModal>
  );
};

export default Modal;
