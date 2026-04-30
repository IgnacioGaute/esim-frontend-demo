import CircleIcon from '@mui/icons-material/Circle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Checkbox, Stack } from '@mui/material';
import React from 'react';
import BundleAmountData from '~/components/BundleAmountData';
import BundleDuration from '~/components/BundleDuration';
import { bundlePrice } from '~/libs/bundlePrice';
import { Bundle } from '~/types/bundle';
import { BundleCardModal } from './components';
import { useBundleCard } from './hooks';
import {
  StyledBundleCard,
  StyledBundleCardDataAmount,
  StyledBundleCardDurationDays,
  StyledBundleCardPrice,
} from './styles';

interface Props {
  bundleData: Bundle;
}

const BundleCard: React.FC<Props> = ({ bundleData }) => {
  const { selectedBundle, handleSelectBundle } = useBundleCard(bundleData);

  const [isOpenBundleModal, setIsOpenBundleModal] = React.useState<boolean>(false);

  const handleOpenModal = () => {
    setIsOpenBundleModal(true);
    handleSelectBundle();
  };
  const handleCloseModal = () => setIsOpenBundleModal(false);

  return (
    <>
      <StyledBundleCard
        selected={selectedBundle && selectedBundle.name === bundleData.name}
        onClick={handleOpenModal}
      >
        <Stack gap="5px" justifyContent="space-between" sx={{ hover: { cursor: 'pointer' } }}>
          <Stack>
            <StyledBundleCardDurationDays>
              <BundleDuration bundleDuration={bundleData.duration} />
            </StyledBundleCardDurationDays>
            <StyledBundleCardDataAmount>
              <BundleAmountData bundle={bundleData} roaming={bundleData.roamingEnabled} />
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
            checkedIcon={<CircleIcon />}
          />
        </Stack>
      </StyledBundleCard>
      {isOpenBundleModal && (
        <BundleCardModal
          openModal={isOpenBundleModal}
          handleClose={handleCloseModal}
          bundle={bundleData}
        />
      )}
    </>
  );
};

export default BundleCard;
