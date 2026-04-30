'use client';

import { CloseOutlined } from '@mui/icons-material';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import { useEffect, useRef } from 'react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  maxWidth: 768,
  bgcolor: 'transparent',
  p: 4,
};

type HelpVideoModalProps = {
  open: boolean;
  handleClose: () => void;
  title: string;
  urlVideo: string;
};

export const HelpVideoModal = ({ open, handleClose, title, urlVideo }: HelpVideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const t = setTimeout(async () => {
      const video = videoRef.current;
      if (!video) return;

      try {
        video.currentTime = 0; // opcional: que arranque desde el principio
        video.muted = true;    // 🔑 para que el autoplay no sea bloqueado
        await video.play();
      } catch (err) {
        console.log('Autoplay bloqueado por el navegador:', err);
      }
    }, 0);

    return () => clearTimeout(t);
  }, [open, urlVideo]);

  const onClose = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0; // opcional: resetea al cerrar
    }
    handleClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Box
          display="flex"
          flexDirection="column"
          gap={2}
          bgcolor="background.paper"
          boxShadow={24}
          p={2}
          marginX={2}
          borderRadius={1}
        >
          <Box display="flex" flexDirection="row" alignItems="center">
            <Typography id="modal-modal-title" variant="h6" component="h2" flex={1}>
              {title}
            </Typography>
            <Button variant="text" color="error" size="small" onClick={onClose}>
              <CloseOutlined />
            </Button>
          </Box>

          <Box>
            <video
              ref={videoRef}
              style={{ maxWidth: '100%', maxHeight: '320px', width: '100%' }}
              src={urlVideo}
              controls
              playsInline
              preload="auto"
            />
          </Box>
        </Box>
      </Box>
    </Modal>
  );
};
