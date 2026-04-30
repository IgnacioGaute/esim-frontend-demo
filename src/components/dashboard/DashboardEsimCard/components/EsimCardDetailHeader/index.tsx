import { Redeem } from '@mui/icons-material';
import { Button, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import Tooltip, { TooltipProps, tooltipClasses } from '@mui/material/Tooltip';
import React from 'react';
import DashboardEsimSharedModal from '~/components/dashboard/DashboardEsimSharedModal';
import { Box, Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';
import EsimCardBundleState from '../EsimCardBundleState';
import { StyledEsimCardFlag } from './styles';

interface Props {
  countryFlag: string;
  country: string;
  bundle: string;
  showState?: boolean | string;
  providerReferenceId?: string;
  showBtnQR?: boolean;
  isHeart?: boolean;
}

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 12,
  },
}));

const noBtnQr = ['depleted', 'expired', 'revoked', 'lapsed'];

const EsimCardDetailHeader: React.FC<Props> = ({
  countryFlag,
  country,
  bundle,
  showState = false,
  providerReferenceId,
  showBtnQR = true,
  isHeart = false,
}) => {
  const [openSharedModal, setOpenSharedModal] = React.useState<boolean>(false);
  const [imageError, setImageError] = React.useState<boolean>(false);
  const { translate } = useTranslateSite('');

  const FALLBACK_IMAGE_URL = 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg';

  const handleImageError = () => {
    setImageError(true);
  };

  React.useEffect(() => {
    setImageError(false);
  }, [countryFlag]);

  const handleOpenModal = () => setOpenSharedModal(true);
  const handleCloseModal = () => setOpenSharedModal(false);

  const isEnabledBtnQr =
    showState &&
    noBtnQr.some(
      value => value.toLocaleLowerCase().trim() === String(showState).toLocaleLowerCase().trim()
    )
      ? false
      : true;

  const bundleName = bundle.split('_');
  const bundleNameFilter = bundleName.filter(
    (string: string, index: number) => index !== 0 && index !== 3
  );

  const formatBundle = bundleNameFilter
    .map((string: string) => {
      if (string.includes('D')) {
        const days = parseInt(string.charAt(0));

        return string.replace(
          'D',
          `${
            days > 1 ? ` ${translate('duration_days.days')}` : ` ${translate('duration_days.day')}`
          }`
        );
      }
      if (string.includes('UL')) {
        return translate('bundle_details.data.value');
      }

      return string;
    })
    .filter((bundleString: string) => !bundleString.includes('V') && bundleString !== 'U');

  return (
    <>
      <Box direction="row" justifyContent="space-between" alignItems="center">
        <Box direction="row" gap="10px">
          <StyledEsimCardFlag
            src={imageError ? FALLBACK_IMAGE_URL : countryFlag}
            onError={handleImageError}
            alt={country}
          />
          <Box>
            <Text fontWeight="600" fontSize="1.1rem">
              {country}
            </Text>
            <Text fontWeight="500" fontSize="0.85rem">
              {formatBundle.join(', ')}
            </Text>
          </Box>
          {showState && <EsimCardBundleState state={showState as string} />}
        </Box>
        {isHeart && (
          <Button
            onClick={handleOpenModal}
            variant="text"
            sx={{ width: '160px', textTransform: 'none', flexDirection: 'column' }}
          >
            {translate('bundle_details.shared_info')}
            <img
              src="/images/corazon.jpg"
              style={{
                height: '50px',
              }}
            />
          </Button>
        )}
        {!isHeart && isEnabledBtnQr && showBtnQR && (
          <LightTooltip
            disableFocusListener
            title={translate('bundle_details.shared_info')}
            placement="top-start"
            arrow
            sx={{ marginBottom: '4px !important' }}
          >
            <IconButton>
              <Redeem onClick={handleOpenModal} />
            </IconButton>
          </LightTooltip>
        )}
      </Box>
      {openSharedModal && (
        <DashboardEsimSharedModal
          openModal={openSharedModal}
          handleClose={handleCloseModal}
          providerReferenceId={providerReferenceId}
        />
      )}
    </>
  );
};

export default EsimCardDetailHeader;
