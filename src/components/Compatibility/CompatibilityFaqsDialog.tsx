'use client';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import { useEffect, useRef } from 'react';
import { useTranslateSite } from '~/hooks';

type Props = { open: boolean; onClose: () => void };

export default function CompatibilityFaqsDialog({ open, onClose }: Props) {
  const { translate } = useTranslateSite('compatible_devices');
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open && closeBtnRef.current) closeBtnRef.current.focus();
  }, [open]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby="compat-faqs-title"
      aria-describedby="compat-faqs-desc"
      fullWidth
      maxWidth="md"
    >
      <DialogTitle id="compat-faqs-title">{translate('help.title')}</DialogTitle>

      <DialogContent dividers id="compat-faqs-desc">
        <Stack spacing={2}>
          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q1')}
            </Typography>
            <Typography variant="body1">{translate('help.a1')}</Typography>
          </section>

          <Divider />

          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q2')}
            </Typography>
            <Typography variant="body1">{translate('help.a2')}</Typography>
          </section>

          <Divider />

          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q3')}
            </Typography>
            <Typography variant="body1">{translate('help.a3')}</Typography>
          </section>

          <Divider />

          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q4')}
            </Typography>
            <Typography variant="body1">{translate('help.a4')}</Typography>
          </section>

          <Divider />

          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q5')}
            </Typography>
            <Typography variant="body1">{translate('help.a5')}</Typography>
          </section>

          <Divider />

          <section>
            <Typography variant="subtitle1" fontWeight={700} gutterBottom>
              {translate('help.q6')}
            </Typography>
            <Typography variant="body1">{translate('help.a6')}</Typography>
          </section>
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button
          ref={closeBtnRef}
          onClick={onClose}
          autoFocus
          variant="contained"
          color="primary"
          size="small"
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.95rem',
            borderRadius: '9999px',
            px: 2,
            py: 0.75,
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          }}
        >
          {translate('help.close')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
