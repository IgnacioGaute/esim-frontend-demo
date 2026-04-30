import CircleIcon from '@mui/icons-material/Circle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Box, Checkbox, Stack } from '@mui/material';
import React from 'react';
import BundleAmountData from '~/components/BundleAmountData';
import { useResellerSite } from '~/hooks';
import { bundleAmount } from '~/libs/bundleAmount';
import { bundleDurationInDays } from '~/libs/bundleDurationInDays';
import { bundlePrice } from '~/libs/bundlePrice';
import { Bundle } from '~/types/bundle';
import { useBundleCard } from './hooks';
import {
  StyledBundleCard,
  StyledBundleCardDataAmount,
  StyledBundleCardDurationDays,
  StyledBundleCardEtiqueta,
  StyledBundleCardPrice,
} from './styles';

interface Props {
  bundleData: Bundle;
  translate?: any;
  texts: any;
  shouldAutoOpen?: boolean;
  type?: string;
  isRegional?: boolean;
  onOpenModalDetail?: (values: any) => void;
}

const BundleCard: React.FC<Props> = ({
  bundleData,
  translate,
  texts,
  shouldAutoOpen,
  type = 'unlimited',
  isRegional = false,
  onOpenModalDetail,
}) => {
  const { selectedBundle, handleSelectBundle } = useBundleCard(bundleData);
  const { isResllerSite, resellerInfo } = useResellerSite();

  // const [isOpenBundleModal, setIsOpenBundleModal] = React.useState<boolean>(false);
  const isOpenBundleModal = React.useRef(false);
  const [hasAutoOpened, setHasAutoOpened] = React.useState<boolean>(false);

  const handleOpenModal = () => {
    // // setIsOpenBundleModal(true);
    // isOpenBundleModal.current = true;
    handleSelectBundle();

    if (onOpenModalDetail) {
      onOpenModalDetail({
        texts,
        bundleData,
        isRegional,
      });
    }

    // Only add to URL if this is a manual click, not an auto-open
    if (!shouldAutoOpen) {
      const newSearchParams = new URLSearchParams(window.location.search);
      newSearchParams.set('bundle', bundleData.name);
      const newUrl = `${window.location.pathname}?${newSearchParams.toString()}`;
      window.history.pushState({}, '', newUrl);
    }
  };

  const handleCloseModal = () => {
    // setIsOpenBundleModal(false);
    isOpenBundleModal.current = false;

    // Remove bundle parameter when closing
    const newSearchParams = new URLSearchParams(window.location.search);
    newSearchParams.delete('bundle');
    const newUrl = newSearchParams.toString()
      ? `${window.location.pathname}?${newSearchParams.toString()}`
      : window.location.pathname;
    window.history.pushState({}, '', newUrl);
  };

  // Auto-open modal on initial mount if shouldAutoOpen is true
  React.useEffect(() => {
    if (shouldAutoOpen && !hasAutoOpened) {
      setHasAutoOpened(true);
      handleOpenModal();
    }
  }, [shouldAutoOpen]);

  const [group] = bundleData.groups;

  const bundleType = group?.length >= 1 ? group.replace('Standard ', '') : '';
  const bundleAmountCalc = bundleAmount(bundleData);
  const durationCalc = bundleDurationInDays(bundleData.duration);

  return (
    <>
      <StyledBundleCard
        selected={selectedBundle && selectedBundle.name === bundleData.name}
        resellerColor={isResllerSite ? resellerInfo?.palette?.primary : null}
        allPlan={type === 'all'}
        onClick={handleOpenModal}
      >
        <Stack
          gap="5px"
          flex={1}
          justifyContent="space-between"
          sx={{ hover: { cursor: 'pointer' } }}
          pb={2}
        >
          <Stack flex={1}>
            <Box flex={1}>
              <Box
                display="flex"
                flexDirection="row"
                alignItems="flex-start"
                mb={1}
                width="100%"
                minWidth={0}
                overflow="hidden"
              >
                <Box flexShrink={0} minWidth="fit-content">
                  <StyledBundleCardDurationDays>
                    {type == 'unlimited'
                      ? bundleData.duration
                      : type == 'limited'
                      ? bundleAmountCalc?.dataAmount
                      : bundleData.unlimited
                      ? bundleData.duration
                      : bundleAmountCalc?.dataAmount}
                  </StyledBundleCardDurationDays>
                </Box>

                <Box
                  height={25}
                  width={1.5}
                  mx={1}
                  bgcolor="#929292"
                  flexShrink={0}
                />

                <Box
                  flex={1}
                  minWidth={0}
                  overflow="hidden"
                  display="flex"
                  alignItems="flex-start"
                >
                  <StyledBundleCardEtiqueta>
                    {type == 'unlimited' ? (
                      durationCalc.isDay
                        ? translate
                          ? translate('duration_days.day')
                          : texts?.duration_days.day
                        : translate
                        ? translate('duration_days.days')
                        : texts?.duration_days.days
                    ) : type == 'limited' ? (
                      translate('unlimited_data.data_plans')
                    ) : bundleData.unlimited ? (
                      durationCalc.isDay ? translate('duration_days.day') : translate('duration_days.days')
                    ) : (
                      translate('unlimited_data.data_plans')
                    )}
                  </StyledBundleCardEtiqueta>
                </Box>
              </Box>
              <StyledBundleCardDataAmount>
                <BundleAmountData
                  bundle={bundleData}
                  translate={translate}
                  texts={texts}
                  roaming={bundleData.roamingEnabled}
                />
              </StyledBundleCardDataAmount>
            </Box>
            <Box width="100%" textAlign="center" mb={2}>
              <Box height={2} width={30} bgcolor="#000" mx="auto" />
            </Box>
          </Stack>

          <Stack display="flex" flexDirection="column" gap={2}>
            {/*<StyledBundleCardDataAmount>
              <BundleAmountData
                bundle={bundleData}
                roaming={bundleData.roamingEnabled}
                translate={translate}
                texts={texts}
                bundleType={bundleType}
                showTextMain={false}
              />
            </StyledBundleCardDataAmount>*/}
            <StyledBundleCardPrice>{bundlePrice(bundleData.price)}</StyledBundleCardPrice>
          </Stack>
        </Stack>
        <Stack paddingRight="10px" alignItems="end" justifyContent="flex-end">
          <Checkbox
            checked={selectedBundle && selectedBundle.name === bundleData.name ? true : false}
            onChange={handleSelectBundle}
            sx={{ padding: '0px' }}
            icon={<RadioButtonUncheckedIcon />}
            checkedIcon={
              <CircleIcon sx={{ color: isResllerSite ? resellerInfo?.palette?.secondary : '' }} />
            }
          />
        </Stack>
      </StyledBundleCard>
    </>
  );
};

export default BundleCard;
