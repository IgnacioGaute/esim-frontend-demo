'use client';

import { Turnstile } from '@marsidev/react-turnstile';
import { Email as EmailIcon, Person as PersonIcon, Phone as PhoneIcon } from '@mui/icons-material';
import {
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useMemo, useState } from 'react';
import Swal from 'sweetalert2';

import Layout from '~/components/Layout';
import { NavStyledImage } from '~/components/NavBar/styles';
import { artimeContactEndpoint } from '~/consts/airtimeContactEndpoint';
import { useTranslateSite } from '~/hooks';

const PHONE_MAX_DIGITS = 15;
const PHONE_MIN_DIGITS = 7;
const PHONE_MAX_LEN = PHONE_MAX_DIGITS + 1;

const onlyDigits = (v: string) => v.replace(/\D/g, '');
const sanitizePhone = (raw: string) => {
  let s = raw.replace(/[^\d+]/g, '');
  const plus = s.startsWith('+');
  s = s.replace(/[+]/g, '');
  const digits = onlyDigits(s).slice(0, PHONE_MAX_DIGITS);
  return (plus ? '+' : '') + digits;
};

type FormState = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

type BodyEmailContact = {
  name: string;
  phone: string;
  email: string;
  message: string;
  captchaToken: string;
};

const Index: React.FC = () => {
  const { translate } = useTranslateSite('contact_section');
  const router = useRouter();

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [accepted, setAccepted] = useState(true);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState('');

  console.log('TURNSTILE KEY EXISTS:', !!siteKey);
  console.log('TURNSTILE KEY LENGTH:', siteKey?.length || 0);

  const validateField = (name: keyof FormState, value: string) => {
    switch (name) {
      case 'name':
        return value.trim() ? '' : translate('required_tag');

      case 'email': {
        if (!value.trim()) return translate('required_tag');
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
        return ok ? '' : translate('valid_desp');
      }

      case 'message':
        return value.trim() ? '' : translate('required_tag');

      case 'phone': {
        if (!value.trim()) return '';
        const v = sanitizePhone(value);
        const n = onlyDigits(v).length;
        if (n < PHONE_MIN_DIGITS || n > PHONE_MAX_DIGITS) return translate('required_tag');
        if (v.includes('+') && !v.startsWith('+')) return translate('required_tag');
        return '';
      }

      default:
        return '';
    }
  };

  const runValidationAll = (state: FormState) => {
    const next = {
      name: validateField('name', state.name),
      email: validateField('email', state.email),
      phone: validateField('phone', state.phone),
      message: validateField('message', state.message),
    };

    setErrors(next);
    setTouched({ name: true, email: true, phone: true, message: true });

    return !(Object.values(next).some(Boolean) || !accepted);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? sanitizePhone(value) : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof FormState, nextValue),
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const v = name === 'phone' ? sanitizePhone(value) : value;

    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateField(name as keyof FormState, v),
    }));

    if (name === 'phone' && v !== formData.phone) {
      setFormData((prev) => ({ ...prev, phone: v }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!accepted) {
      Swal.fire({
        icon: 'error',
        title: translate('valid_title'),
        text: translate('checkbox'),
      });
      return;
    }

    if (!runValidationAll(formData)) {
      Swal.fire({
        icon: 'error',
        title: translate('valid_title'),
        text: translate('valid_desp'),
      });
      return;
    }

    if (!captchaToken) {
      Swal.fire({
        icon: 'error',
        title: 'Captcha requerido',
        text: 'Por favor verificá que no sos un bot.',
      });
      return;
    }

    const payload: BodyEmailContact = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: sanitizePhone(formData.phone.trim()),
      message: formData.message.trim(),
      captchaToken,
    };

    const url =
      artimeContactEndpoint && artimeContactEndpoint !== 'undefined'
        ? artimeContactEndpoint.startsWith('http')
          ? artimeContactEndpoint
          : `${window.location.origin}${artimeContactEndpoint}`
        : `${window.location.origin}/api/contact`;

    try {
      setSubmitting(true);

      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/plain, */*',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        await Swal.fire({
          icon: 'success',
          title: translate('success_title'),
          text: translate('success_desp'),
        });
        router.push('/');
      } else {
        let detail = '';
        try {
          const ct = res.headers.get('content-type') || '';
          detail = ct.includes('application/json')
            ? (await res.json())?.message || ''
            : await res.text();
        } catch {
          detail = '';
        }

        Swal.fire({
          icon: 'error',
          title: translate('err_title'),
          text: detail || translate('err_desp'),
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: translate('err_title'),
        text: translate('err_desp'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const checkboxLabelNode = useMemo(() => {
    const full = translate('checkbox');
    const rx =
      /(terms?\s+and\s+conditions|t[eé]rminos?\s+y\s+condiciones|termos?\s+e\s+condi[cç][oõ]es)/i;

    const match = full.match(rx);
    if (!match) return <span>{full}</span>;

    const start = match.index ?? 0;
    const end = start + match[0].length;

    return (
      <>
        {full.slice(0, start)}
        <Link href="/terms" style={{ textDecoration: 'underline', textUnderlineOffset: '2px' }}>
          {full.slice(start, end)}
        </Link>
        {full.slice(end)}
      </>
    );
  }, [translate]);

  return (
    <Layout>
      <Container maxWidth="sm" sx={{ mt: 4, mb: 6 }}>
        <Box
          component="form"
          onSubmit={handleSubmit}
          noValidate
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 3,
            p: 4,
            borderRadius: 2,
            boxShadow: '0 4px 20px rgba(0,0,0,.1)',
            backgroundColor: 'background.paper',
          }}
        >
          <Link href="/" style={{ textAlign: 'center' }}>
            <NavStyledImage src="/images/airtime-connect-logo.png" alt="Logo" />
          </Link>

          <Typography
            variant="h5"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 'bold', textAlign: 'center' }}
          >
            {translate('title_form')}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ mb: 2, textAlign: 'center' }}>
            {translate('desp_form')}
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label={translate('label_name')}
                name="name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.name && errors.name)}
                helperText={touched.name && errors.name ? errors.name : ' '}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                placeholder={translate('optional_tag')}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label={`${translate('label_email')} *`}
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.email && errors.email)}
                helperText={touched.email && errors.email ? errors.email : ' '}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label={translate('label_phone')}
                name="phone"
                type="tel"
                value={formData.phone}
                onInput={(e) => {
                  const v = sanitizePhone((e.target as HTMLInputElement).value);
                  if (v !== formData.phone) {
                    setFormData((p) => ({ ...p, phone: v }));
                  }
                }}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.phone && errors.phone)}
                helperText={touched.phone && errors.phone ? errors.phone : ' '}
                inputProps={{
                  inputMode: 'tel',
                  autoComplete: 'tel',
                  maxLength: PHONE_MAX_LEN,
                  pattern: '^\\+?\\d{0,15}$',
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={4}
                label="Deja tu mensaje"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={Boolean(touched.message && errors.message)}
                helperText={touched.message && errors.message ? errors.message : ' '}
                variant="outlined"
              />
            </Grid>

            <Grid item xs={12}>
              <Box>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  Turnstile key: {siteKey ? 'cargada' : 'faltante'}
                </Typography>

                {!!siteKey && (
                  <Turnstile
                    siteKey={siteKey}
                    onSuccess={(token) => {
                      console.log('TURNSTILE SUCCESS', token);
                      setCaptchaToken(token);
                    }}
                    onExpire={() => {
                      console.log('TURNSTILE EXPIRED');
                      setCaptchaToken('');
                    }}
                    onError={(error) => {
                      console.log('TURNSTILE ERROR', error);
                      setCaptchaToken('');
                    }}
                  />
                )}
              </Box>
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox checked={accepted} onChange={(_, v) => setAccepted(v)} required />
                }
                label={checkboxLabelNode}
                sx={{
                  '& .MuiFormControlLabel-label::first-letter': {
                    textTransform: 'uppercase',
                  },
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                fullWidth
                disabled={submitting}
                variant="contained"
                size="large"
                sx={{ py: 1.5, borderRadius: 1, textTransform: 'none', fontSize: '1rem' }}
              >
                {submitting ? 'Enviando…' : translate('submit')}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Layout>
  );
};

export default Index;