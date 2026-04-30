'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import Layout from '~/components/Layout';

import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import TravelExploreRoundedIcon from '@mui/icons-material/TravelExploreRounded';
import { alpha, Box, Button, Container, Stack, Typography, useTheme } from '@mui/material';

export const metadata = {
  title: '404 | Airtime',
};

const NotFoundPage = () => {
  const theme = useTheme();
  const params = useParams<{ locale: string }>();
  const locale = params?.locale ?? 'en';

  const btnBase = {
    textTransform: 'none',
    borderRadius: 2,
    px: 2.25,
    py: 0.75,
    fontWeight: 600,
    transition: 'transform .15s ease, box-shadow .15s ease',
    '&:hover': { transform: 'translateY(-1px)', boxShadow: 3 },
  } as const;

  return (
    <Layout>
      <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.05) }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
          <Box
            sx={{
              maxWidth: 1040,
              mx: 'auto',
              bgcolor: 'background.paper',
              borderRadius: 3,
              boxShadow: '0 8px 30px rgba(0,0,0,.06)',
              border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
              p: { xs: 4, md: 6 },
            }}
          >
            <Stack
              direction={{ xs: 'column-reverse', md: 'row' }}
              alignItems="center"
              justifyContent="space-between"
              spacing={{ xs: 5, md: 8 }}
            >
              <Box sx={{ textAlign: { xs: 'center', md: 'left' }, flex: 1, minWidth: 0 }}>
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{ fontWeight: 800, mb: 1.5, letterSpacing: -0.3, lineHeight: 1.1 }}
                >
                  Page not found
                </Typography>

                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 3, maxWidth: 560, mx: { xs: 'auto', md: 'inherit' } }}
                >
                  The URL you’re trying to visit doesn’t exist or was moved. Check the address or go
                  back home.
                </Typography>

                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1.75}
                  justifyContent={{ xs: 'center', md: 'flex-start' }}
                >
                  <Button
                    component={Link}
                    href={`/${locale}`}
                    variant="contained"
                    startIcon={<HomeRoundedIcon />}
                    sx={btnBase}
                    aria-label="Back home"
                  >
                    Back home
                  </Button>

                  <Button
                    component={Link}
                    href={`/${locale}/contact`}
                    variant="outlined"
                    startIcon={<SupportAgentRoundedIcon />}
                    sx={btnBase}
                    aria-label="Contact support"
                  >
                    Contact support
                  </Button>

                  <Button
                    component={Link}
                    href={`/${locale}/esim`}
                    variant="text"
                    startIcon={<TravelExploreRoundedIcon />}
                    sx={btnBase}
                    aria-label="Explore plans"
                  >
                    Explore plans
                  </Button>
                </Stack>
              </Box>

              <Box
                sx={{
                  width: { xs: '100%', md: 440 },
                  maxWidth: 520,
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                }}
                aria-hidden
              >
                <svg viewBox="0 0 680 500" style={{ width: '100%', height: 'auto' }} role="img">
                  <defs>
                    <linearGradient id="g" x1="0" x2="1">
                      <stop offset="0%" stopColor={alpha(theme.palette.primary.main, 0.28)} />
                      <stop offset="100%" stopColor={theme.palette.primary.main} />
                    </linearGradient>
                  </defs>

                  <rect x="0" y="0" width="680" height="500" fill="none" />
                  <path
                    d="M60,380 C170,330 260,440 360,395 C460,350 540,440 640,395"
                    fill="none"
                    stroke="url(#g)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <circle cx="360" cy="215" r="92" fill={alpha(theme.palette.primary.main, 0.1)} />
                  <text
                    x="360"
                    y="245"
                    textAnchor="middle"
                    fontSize="118"
                    fontWeight="800"
                    fill={theme.palette.primary.main}
                    fontFamily="inherit"
                  >
                    404
                  </text>
                </svg>
              </Box>
            </Stack>
          </Box>
        </Container>
      </Box>
    </Layout>
  );
};

export default NotFoundPage;
