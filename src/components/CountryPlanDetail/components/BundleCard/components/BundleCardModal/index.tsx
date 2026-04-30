import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CellWifiIcon from '@mui/icons-material/CellWifi';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CloseIcon from '@mui/icons-material/Close';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import MobileFriendlyIcon from '@mui/icons-material/MobileFriendly';
import PublicIcon from '@mui/icons-material/Public';
import WifiTetheringIcon from '@mui/icons-material/WifiTethering';
import { Box as MuiBox, Button, Chip, Divider, IconButton, Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { Box, Modal, Text } from '~/components/mui';
import { QuantityInput } from '~/components/PlanActions/components';
import { AddToShoppingCart } from '~/components/shoppingCart';
import { useCompatibilityModal, useGetCountries } from '~/hooks';
import { Bundle } from '~/types/bundle';
import { StyledAddToCartContainer, StyledButtonContainer, StyledQtyContainer } from './styles';

interface Props {
  openModal: boolean;
  handleClose: () => void;
  bundle: Bundle;
  texts?: any;
  translate?: any;
  isRegional?: boolean;
}

const GRADIENT = 'linear-gradient(135deg, #0B74D1 0%, #0a5ba8 100%)';

const StatChip = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) => (
  <MuiBox
    display="flex"
    alignItems="center"
    gap={0.6}
    sx={{
      px: 1.5,
      py: 0.75,
      borderRadius: '10px',
      bgcolor: '#f0f6ff',
      border: '1px solid #d0e4f7',
      flex: '1 1 auto',
      minWidth: 0,
    }}
  >
    <MuiBox sx={{ color: '#0B74D1', display: 'flex', flexShrink: 0, fontSize: 16 }}>{icon}</MuiBox>
    <Typography
      sx={{
        fontSize: '0.78rem',
        fontWeight: 600,
        color: '#1e3a5f',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
      }}
    >
      {label}
    </Typography>
  </MuiBox>
);

const BundleCardModal: React.FC<Props> = ({
  openModal,
  handleClose,
  bundle,
  texts,
  translate,
  isRegional = false,
}) => {
  const { handleCompatibilityModalOpen } = useCompatibilityModal();
  const { handleLoadCountries } = useGetCountries();
  const [disabledCountryIsos, setDisabledCountryIsos] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!openModal) return;
    handleLoadCountries()
      .then((countries: any[]) => {
        const disabled = new Set<string>(
          (countries ?? []).filter((c: any) => c.enabled === false).map((c: any) => c.iso)
        );
        setDisabledCountryIsos(disabled);
      });
  }, [openModal]);

  const [group] = bundle.groups;
  const bundleType = group?.length >= 1 ? group.toLowerCase().replaceAll(' ', '_') : '';
  const isLongDuration = bundle.groups?.includes('Standard Long Duration');

  const flagSrc = isRegional
    ? 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg'
    : `https://flagsapi.com/${bundle.countries[0]?.iso}/flat/64.png`;

  const bundleNameUpper = (bundle.name ?? '').toUpperCase();
  const regionNameFromBundle = bundleNameUpper.includes('_REUL_') ? 'Europe Lite'
    : bundleNameUpper.includes('_REUX_') ? 'Europe Extra'
    : bundleNameUpper.includes('_RGB_') ? 'Global'
    : bundleNameUpper.includes('_RCI_') ? 'CIS'
    : bundleNameUpper.includes('_RCE_') ? 'Central America'
    : null;

  const regionName = regionNameFromBundle ?? bundle.countries[0]?.name ?? '';

  const dataLabel = bundle.unlimited
    ? translate ? translate('bundle_details.data.value') : 'Ilimitado'
    : `${(bundle.dataAmount / 1000).toFixed(0)} GB`;

  const durationLabel = `${bundle.duration} ${
    bundle.duration > 1
      ? translate ? translate('bundle_details.validity.is_days') : 'días'
      : translate ? translate('bundle_details.validity.is_day') : 'día'
  }`;

  const speedLabel = bundle.speed?.join(', ') || '--';
  const roamingLabel = bundle.roamingEnabled.length >= 1
    ? translate ? translate('bundle_details.roaming.is_valid') : 'Sí'
    : translate ? translate('bundle_details.roaming.is_not_valid') : 'No';

  const infoTexts = [
    translate ? translate('bundle_details.utils.quick_setup') : texts?.utils?.quick_setup,
    translate ? translate('bundle_details.utils.no_additional_charges') : texts?.utils?.no_additional_charges,
    translate ? translate('bundle_details.utils.immediate_delivery') : texts?.utils?.immediate_delivery,
    translate ? translate('bundle_details.utils.share_internet') : texts?.utils?.share_internet,
    translate ? translate('bundle_details.utils.compatibility_esim') : texts?.utils?.compatibility_esim,
    translate ? translate('bundle_details.utils.connect_social') : texts?.utils?.connect_social,
    translate ? translate('bundle_details.utils.recieve_all_sms') : texts?.utils?.recieve_all_sms,
  ].filter(Boolean);

  const planTypeLabel = translate ? translate(`bundle_group.${bundleType}`) : bundleType;
  const showPlanType = planTypeLabel && !planTypeLabel.includes('bundle.group');

  return (
    <Modal open={openModal} onClose={handleClose} width="34%" id={`modal-detail-${bundle.name}`}>
      <>
        {/* Header */}
        <MuiBox sx={{ background: GRADIENT, borderRadius: '12px 12px 0 0', p: 2.5, pb: 2 }}>
          <MuiBox display="flex" justifyContent="space-between" alignItems="flex-start">
            <MuiBox display="flex" alignItems="center" gap={1.5}>
              <img
                src={flagSrc}
                alt={regionName}
                width={44}
                height={44}
                style={{ borderRadius: '50%', border: '2px solid rgba(255,255,255,0.6)', objectFit: 'cover', flexShrink: 0 }}
                onError={(e: any) => { e.target.src = 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg'; }}
              />
              <MuiBox>
                <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  eSIM
                </Typography>
                <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '1.1rem', lineHeight: 1.2 }}>
                  {regionName}
                </Typography>
              </MuiBox>
            </MuiBox>
            <IconButton size="small" onClick={handleClose} sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.12)' } }}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </MuiBox>

          <MuiBox mt={1.5}>
            <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>
              {dataLabel}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.82rem', mt: 0.3 }}>
              {durationLabel}
              {bundle.roamingEnabled.length > 0 && (
                <> · Roaming en {bundle.roamingEnabled.length} países</>
              )}
            </Typography>
          </MuiBox>
        </MuiBox>

        {/* Body */}
        <MuiBox sx={{ px: 2.5, pt: 2, pb: 1, overflowY: 'auto', maxHeight: '52vh' }}>
          {/* Stats chips */}
          <MuiBox display="flex" flexWrap="wrap" gap={1} mb={2}>
            <StatChip icon={<ImportExportIcon sx={{ fontSize: 16 }} />} label={dataLabel} />
            <StatChip icon={<CalendarMonthIcon sx={{ fontSize: 16 }} />} label={durationLabel} />
            <StatChip icon={<CellWifiIcon sx={{ fontSize: 16 }} />} label={speedLabel} />
            <StatChip icon={<WifiTetheringIcon sx={{ fontSize: 16 }} />} label={`Roaming: ${roamingLabel}`} />
            {showPlanType && (
              <StatChip icon={<PublicIcon sx={{ fontSize: 16 }} />} label={planTypeLabel} />
            )}
          </MuiBox>

          {/* Países del plan (Long Duration) */}
          {isLongDuration && bundle.countries.length > 0 && (
            <MuiBox mb={2}>
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>
                {translate ? translate('bundle_details.included_countries') : 'Países incluidos'} ({bundle.countries.length})
              </Typography>
              <MuiBox
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '5px',
                  maxHeight: 120,
                  overflowY: 'auto',
                  pr: 0.5,
                  '&::-webkit-scrollbar': { width: 4 },
                  '&::-webkit-scrollbar-thumb': { bgcolor: '#d1d5db', borderRadius: 4 },
                }}
              >
                {bundle.countries.map((country: any, i: number) => {
                  const isUnavailable = disabledCountryIsos.has(country.iso);
                  return (
                    <Chip
                      key={`${country.iso}-${i}`}
                      size="small"
                      icon={
                        <img
                          src={`https://flagsapi.com/${country.iso}/flat/24.png`}
                          alt=""
                          width={16}
                          height={16}
                          style={{ borderRadius: 2, marginLeft: 6 }}
                          onError={(e: any) => { e.target.style.display = 'none'; }}
                        />
                      }
                      label={isUnavailable ? `${country.name} (No disponible)` : country.name}
                      sx={{
                        bgcolor: isUnavailable ? '#fff5f5' : '#f8fafc',
                        border: `1px solid ${isUnavailable ? '#f3c7c7' : '#e2e8f0'}`,
                        fontSize: '0.73rem',
                        fontWeight: 500,
                        color: isUnavailable ? '#C62828' : '#374151',
                        height: 26,
                        '& .MuiChip-icon': { mr: '-2px' },
                      }}
                    />
                  );
                })}
              </MuiBox>
            </MuiBox>
          )}

          {/* Roaming países */}
          {bundle.roamingEnabled.length > 0 && (
            <MuiBox mb={2}>
              <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>
                Roaming ({bundle.roamingEnabled.length})
              </Typography>
              <MuiBox sx={{ display: 'flex', flexWrap: 'wrap', gap: '5px', maxHeight: 90, overflowY: 'auto' }}>
                {bundle.roamingEnabled.map((country: any, i: number) => {
                  const isUnavailable = disabledCountryIsos.has(country.iso);
                  return (
                    <Chip
                      key={`roaming-${country.iso}-${i}`}
                      size="small"
                      icon={
                        <img
                          src={`https://flagsapi.com/${country.iso}/flat/24.png`}
                          alt=""
                          width={16}
                          height={16}
                          style={{ borderRadius: 2, marginLeft: 6 }}
                          onError={(e: any) => { e.target.style.display = 'none'; }}
                        />
                      }
                      label={isUnavailable ? `${country.name} (No disponible)` : country.name}
                      sx={{
                        bgcolor: isUnavailable ? '#fff5f5' : '#fff7ed',
                        border: `1px solid ${isUnavailable ? '#f3c7c7' : '#fed7aa'}`,
                        fontSize: '0.73rem',
                        fontWeight: 500,
                        color: isUnavailable ? '#C62828' : '#92400e',
                        height: 26,
                        '& .MuiChip-icon': { mr: '-2px' },
                      }}
                    />
                  );
                })}
              </MuiBox>
            </MuiBox>
          )}

          <Divider sx={{ mb: 1.5 }} />

          {/* Beneficios */}
          <MuiBox display="flex" flexWrap="wrap" gap={0.5} mb={1.5}>
            {infoTexts.map((text, i) => (
              <MuiBox key={i} display="flex" alignItems="flex-start" gap={0.5} width="48%">
                <CheckCircleOutlineIcon sx={{ fontSize: 14, color: '#0B74D1', mt: '2px', flexShrink: 0 }} />
                <Typography sx={{ fontSize: '0.72rem', color: '#4b5563', lineHeight: 1.4 }}>
                  {text?.replace(/^•\s*/, '')}
                </Typography>
              </MuiBox>
            ))}
          </MuiBox>

          <Button
            onClick={handleCompatibilityModalOpen}
            variant="outlined"
            size="small"
            startIcon={<MobileFriendlyIcon fontSize="inherit" />}
            sx={{ textTransform: 'none', fontSize: '0.75rem', borderRadius: 2, borderColor: '#d1d5db', color: '#374151' }}
          >
            {translate ? translate('bundle_details.utils.check_compatibility') : 'Verificar compatibilidad'}
          </Button>
        </MuiBox>

        {/* Footer */}
        <MuiBox sx={{ px: 2.5, py: 1.5, borderTop: '1px solid #f0f0f0', bgcolor: '#fafafa', borderRadius: '0 0 12px 12px' }}>
          <StyledAddToCartContainer>
            <StyledQtyContainer>
              <QuantityInput />
            </StyledQtyContainer>
            <StyledButtonContainer>
              <AddToShoppingCart
                onClick={handleClose}
                translate={translate}
                texts={{ add_text: 'Agregar al carrito' }}
              />
            </StyledButtonContainer>
          </StyledAddToCartContainer>
        </MuiBox>
      </>
    </Modal>
  );
};

export default BundleCardModal;
