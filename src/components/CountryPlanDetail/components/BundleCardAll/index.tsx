import CircleIcon from '@mui/icons-material/Circle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Checkbox, Stack } from '@mui/material';
import React from 'react';
import BundleAmountData from '~/components/BundleAmountDataAll';
import BundleDuration from '~/components/BundleDurationAll';
import { useResellerSite } from '~/hooks';
import { bundlePrice } from '~/libs/bundlePrice';
import { Bundle } from '~/types/bundle';
import { useBundleCard } from './hooks';
import {
  StyledBundleCard,
  StyledBundleCardDataAmount,
  StyledBundleCardDurationDays,
  StyledBundleCardPrice,
} from './styles';

interface Props {
  bundleData: Bundle;
  translate?: any;
  texts: any;
  shouldAutoOpen?: boolean;
  isRegional?: boolean;
  onOpenModalDetail?: (values: any) => void;
}

const BundleCardAll: React.FC<Props> = ({
  bundleData,
  translate,
  texts,
  shouldAutoOpen,
  onOpenModalDetail,
  isRegional = false,
}) => {
  const { selectedBundle, handleSelectBundle } = useBundleCard(bundleData);
  const { isResllerSite, resellerInfo } = useResellerSite();

  const [isOpenBundleModal, setIsOpenBundleModal] = React.useState<boolean>(false);
  const [hasAutoOpened, setHasAutoOpened] = React.useState<boolean>(false);

  const handleOpenModal = () => {
    // setIsOpenBundleModal(true);
    handleSelectBundle();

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
    setIsOpenBundleModal(false);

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

  return (
    <>
      <StyledBundleCard
        selected={selectedBundle && selectedBundle.name === bundleData.name}
        resellerColor={isResllerSite ? resellerInfo?.palette?.primary : null}
        onClick={handleOpenModal}
      >
        <Stack gap="5px" justifyContent="space-between" sx={{ hover: { cursor: 'pointer' } }}>
          <Stack>
            <StyledBundleCardDurationDays>
              <BundleDuration
                bundleDuration={bundleData.duration}
                translate={translate}
                texts={texts}
              />
            </StyledBundleCardDurationDays>
            <StyledBundleCardDataAmount>
              <BundleAmountData
                bundle={bundleData}
                roaming={bundleData.roamingEnabled}
                translate={translate}
                texts={texts}
                bundleType={bundleType}
              />
            </StyledBundleCardDataAmount>
          </Stack>

          <Stack>
            <StyledBundleCardPrice>{bundlePrice(bundleData.price)}</StyledBundleCardPrice>
          </Stack>
        </Stack>
        <Stack width="auto" height="auto" paddingRight="10px">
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
      {/* {isOpenBundleModal && (
        <BundleCardModal
          openModal={isOpenBundleModal}
          handleClose={handleCloseModal}
          bundle={bundleData}
          translate={translate}
          texts={texts?.bundle_details}
          isRegional={isRegional}
        />
      )} */}
    </>
  );
};

export default BundleCardAll;
