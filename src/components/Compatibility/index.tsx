'use client';

import { Devices, HelpOutline, Search } from '@mui/icons-material';
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import Image from 'next/image';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslateSite } from '~/hooks';
import useEsimCompatibility, { ApiBrand } from '~/hooks/useCatalog';
import CompatibilityFaqsDialog from './CompatibilityFaqsDialog';

const CompatibilityPage: React.FC = () => {
  const { translate } = useTranslateSite('compatible_devices');

  // ✅ Evita mostrar "compatible_devices.xxx" cuando no existe traducción
  const tSafe = useCallback(
    (key: string, fallback: string) => {
      try {
        const v = translate(key);

        if (!v) return fallback;
        if (v === key) return fallback;

        // Algunos i18n devuelven "compatible_devices.key" cuando falta el string
        if (typeof v === 'string' && v.includes('compatible_devices.')) return fallback;

        return v as string;
      } catch {
        return fallback;
      }
    },
    [translate]
  );

  const { getCatalog } = useEsimCompatibility(tSafe);

  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqs, setOpenFaqs] = useState(false);

  const [allBrands, setAllBrands] = useState<ApiBrand[]>([]);
  const [brands, setBrands] = useState<ApiBrand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      setLoading(true);
      setError('');

      try {
        const json = await getCatalog();
        if (controller.signal.aborted) return;

        const list = Array.isArray(json?.eSims) ? json.eSims : [];
        setAllBrands(list);
        setBrands(list);
      } catch (e: any) {
        if (controller.signal.aborted) return;

        setError(
          e?.message ??
            tSafe('translate_notification.compatibility.error', 'Error al cargar dispositivos compatibles')
        );
        setAllBrands([]);
        setBrands([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    run();

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tSafe]);

  const handleSearch = (query: string) => {
    const q = query.toLowerCase().trim();
    setSearchQuery(query);

    if (!q) {
      setBrands(allBrands);
      return;
    }

    const filtered = allBrands
      .filter((brand) => {
        const brandMatch = brand.brand.toLowerCase().includes(q);
        const filteredModels = (brand.models ?? []).filter((m) => m.name.toLowerCase().includes(q));
        return brandMatch || filteredModels.length > 0;
      })
      .map((brand) => {
        const brandMatch = brand.brand.toLowerCase().includes(q);
        const filteredModels = (brand.models ?? []).filter((m) => m.name.toLowerCase().includes(q));
        if (brandMatch) return brand;
        if (filteredModels.length > 0) return { ...brand, models: filteredModels };
        return brand;
      });

    setBrands(filtered);
  };

  const showEmptyInitial = useMemo(
    () => !loading && !error && allBrands.length === 0,
    [loading, error, allBrands.length]
  );

  const showNoResults = useMemo(
    () => !loading && !error && allBrands.length > 0 && brands.length === 0,
    [loading, error, allBrands.length, brands.length]
  );

  return (
    <>
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 3,

          // ✅ achica TODO el texto del componente
          fontSize: 14,
          '& .MuiTypography-root': { fontSize: '0.9rem' },
          '& .MuiChip-label': { fontSize: '0.82rem', fontWeight: 600 },
        }}
      >
        <Box sx={{ maxWidth: 1040, mx: 'auto' }}>
          {/* Header */}
          <Box
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 2,
              bgcolor: 'background.default',
              pb: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'action.hover',
                  }}
                >
                  <Devices />
                </Box>

                <Box>
                  <Typography sx={{ fontSize: { xs: '1.15rem', md: '1.35rem' }, fontWeight: 800 }}>
                    {tSafe('modal_title', 'Dispositivos compatibles')}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tSafe('subtitle', 'Busca tu marca o modelo para verificar compatibilidad')}
                  </Typography>
                </Box>
              </Box>

              <Button
                variant="contained"
                size="small"
                onClick={() => setOpenFaqs(true)}
                startIcon={<HelpOutline />}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  boxShadow: 'none',
                  px: 2,
                  whiteSpace: 'nowrap',
                }}
              >
                {tSafe('help.trigger', 'FAQs')}
              </Button>
            </Box>

            {/* Search (✅ más corta y centrada) */}
            <Paper
              elevation={0}
              sx={{
                mt: 2,
                p: 1.25,
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <Box sx={{ width: '100%', maxWidth: 720 }}>
                <TextField
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder={tSafe('input_placeholder', 'Busca tu dispositivo')}
                  fullWidth
                  variant="outlined"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2.5 } }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" />
                      </InputAdornment>
                    ),
                    endAdornment: searchQuery ? (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => handleSearch('')} aria-label="clear" edge="end">
                          ✕
                        </IconButton>
                      </InputAdornment>
                    ) : null,
                  }}
                />
              </Box>
            </Paper>
          </Box>

          {/* Content */}
          <Box sx={{ mt: 2 }}>
            {loading && (
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  p: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  justifyContent: 'center',
                }}
              >
                <CircularProgress size={22} />
                <Typography color="text.secondary">{tSafe('loading', 'Cargando...')}</Typography>
              </Paper>
            )}

            {!loading && error && (
              <Paper elevation={0} sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', p: 4 }}>
                <Typography fontWeight={800} sx={{ mb: 0.5 }}>
                  {tSafe('error.title', 'No pudimos cargar el catálogo')}
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  {error}
                </Typography>
                <Button variant="outlined" onClick={() => window.location.reload()} sx={{ textTransform: 'none' }}>
                  {tSafe('error.retry', 'Reintentar')}
                </Button>
              </Paper>
            )}

            {showEmptyInitial && (
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  p: 5,
                  textAlign: 'center',
                }}
              >
                <Box sx={{ display: 'grid', placeItems: 'center', mb: 1.5 }}>
                  <Image src="/images/search_2838674.png" alt="" width={56} height={56} />
                </Box>
                <Typography fontWeight={900} sx={{ mb: 0.5 }}>
                  {tSafe('empty.title', 'Todavía no hay dispositivos')}
                </Typography>
                <Typography color="text.secondary">
                  {tSafe('empty.desc', 'Cuando el catálogo tenga modelos activos, aparecerán acá.')}
                </Typography>
              </Paper>
            )}

            {showNoResults && (
              <Paper
                elevation={0}
                sx={{
                  borderRadius: 4,
                  border: '1px solid',
                  borderColor: 'divider',
                  p: 5,
                  textAlign: 'center',
                }}
              >
                <Typography fontWeight={900} sx={{ mb: 0.5 }}>
                  {tSafe('device_not_found', 'No se encontraron dispositivos')}
                </Typography>
                <Typography color="text.secondary">
                  {tSafe('noresults.desc', 'Probá con otra marca o modelo. Revisá espacios o abreviaturas.')}
                </Typography>
              </Paper>
            )}

            {!loading && !error && brands.length > 0 && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                gap: 2,
                alignItems: 'start',
              }}
            >
                {brands.map((brand) => {
                  const modelsCount = brand.models?.length ?? 0;
                  const manyModels = modelsCount > 8;

                  return (
                      <Paper
                        key={brand.brand}
                        elevation={0}
                        sx={{
                          borderRadius: 4,
                          border: '1px solid',
                          borderColor: 'divider',
                          overflow: 'hidden',
                          alignSelf: 'start', // ✅ este card no se estira
                        }}
                      >

                      <Box sx={{ p: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                          {/* ✅ Marca más marcada y separada */}
                          <Typography
                            sx={{
                              fontWeight: 900,
                              fontSize: { xs: '1.05rem', md: '1.12rem' },
                              letterSpacing: 0.2,
                            }}
                          >
                            {brand.brand}
                          </Typography>

                          <Chip size="small" label={`${modelsCount}`} sx={{ fontWeight: 800 }} />
                        </Box>

                        <Divider sx={{ my: 1.25 }} />

                        {/* ✅ Grid de modelos sin “alto fijo” si hay pocos */}
                        <Box
                          sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 1,
                            ...(manyModels
                              ? { maxHeight: 260, overflow: 'auto', pr: 0.5 }
                              : { overflow: 'visible' }),
                          }}
                        >
                          {(brand.models ?? []).map((model) => (
                            <Box
                              key={`${brand.brand}-${model.name}`}
                              sx={{
                                border: '1px solid',
                                borderColor: 'divider',
                                borderRadius: 3,
                                p: 1.1,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 1,
                                bgcolor: 'background.paper',
                              }}
                            >
                              <Typography sx={{ fontWeight: 700, fontSize: 14, lineHeight: 1.15 }}>
                                {model.name}
                              </Typography>

                              <Chip
                                size="small"
                                variant="outlined"
                                label={`${model.max_eSIMs ?? '-'} eSIM`}
                                sx={{ fontWeight: 800 }}
                              />
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    </Paper>
                  );
                })}
              </Box>
            )}
          </Box>
        </Box>
      </Box>

      <CompatibilityFaqsDialog open={openFaqs} onClose={() => setOpenFaqs(false)} />
    </>
  );
};

export default CompatibilityPage;
