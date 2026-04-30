import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CellTowerIcon from '@mui/icons-material/CellTower';
import CellWifiIcon from '@mui/icons-material/CellWifi';
import CloseIcon from '@mui/icons-material/Close';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import { Button, Divider, Fade, IconButton, Tooltip } from '@mui/material';
import React, { ReactElement, ReactNode } from 'react';
import { Accordion, Box, Modal, Text } from '~/components/mui';
import { QuantityInput } from '~/components/PlanActions/components';
import { AddToShoppingCart } from '~/components/shoppingCart';
import { Bundle } from '~/types/bundle';
import {
  StyledAddToCartContainer,
  StyledButtonContainer,
  StyledEsimCardFlag,
  StyledQtyContainer,
} from './styles';

import MobileFriendlyIcon from '@mui/icons-material/MobileFriendly';
import NotListedLocationOutlinedIcon from '@mui/icons-material/NotListedLocationOutlined';
import { useCompatibilityModal } from '~/hooks';
interface Props {
  openModal: boolean;
  handleClose: () => void;
  bundle: Bundle;
  texts?: any;
  translate?: any;
  isRegional?: boolean;
}

type BundleDetailData = BundleDetail[];

type BundleDetail = {
  value: string | ReactNode;
  title: string;
  icon: ReactElement;
  show?: boolean;
};

const BundleCardModal: React.FC<Props> = ({
  openModal,
  handleClose,
  bundle,
  texts,
  translate,
  isRegional = false,
}) => {
  const [group] = bundle.groups;
  const bundleType = group?.length >= 1 ? group.toLowerCase().replaceAll(' ', '_') : '';
  const { handleCompatibilityModalOpen } = useCompatibilityModal();

  const bundleDetailData: BundleDetailData = [
    {
      value: bundle.unlimited
        ? `${translate ? translate('bundle_details.data.value') : texts?.data.value}`
        : `${bundle.dataAmount} MB`,
      title: translate ? translate('bundle_details.data.field') : texts?.data.field,
      icon: <ImportExportIcon />,
    },
    {
      value: `${bundle.duration} ${
        bundle.duration > 1
          ? `${translate ? translate('bundle_details.validity.is_days') : texts?.validity.is_days}`
          : `${translate ? translate('bundle_details.validity.is_day') : texts?.validity.is_day}`
      }`,
      title: translate ? translate('bundle_details.validity.field') : texts?.validity.field,
      icon: <CalendarMonthIcon />,
    },
    {
      value: `${bundle.speed?.join(', ')}`,
      title: translate ? translate('bundle_details.red.field') : texts?.red.field,
      icon: <CellWifiIcon />,
    },
    {
      value: `${
        bundle.roamingEnabled.length >= 1
          ? `${translate ? translate('bundle_details.roaming.is_valid') : texts?.roaming.is_valid}`
          : `${
              translate
                ? translate('bundle_details.roaming.is_not_valid')
                : texts?.roaming.is_not_valid
            }`
      }`,
      title: translate ? translate('bundle_details.roaming.field') : texts?.roaming.field,
      icon: <CellTowerIcon />,
    },
    {
      value: translate ? (
        <Box direction="row" alignItems="center" justifyContent="center">
          <Text>{translate(`bundle_group.${bundleType}`)}</Text>

          <Tooltip
            title={
              translate
                ? translate(`bundles_types_description.${bundleType}`)
                : texts?.bundles_types_description
            }
            slots={{
              transition: Fade,
            }}
            slotProps={{
              transition: { timeout: 600 },
            }}
            placement="top"
            sx={{ cursor: 'pointer' }}
          >
            <NotListedLocationOutlinedIcon />
          </Tooltip>
        </Box>
      ) : (
        bundleType
      ),
      title: 'Plan',
      icon: <TravelExploreIcon />,
      show: !translate(`bundle_group.${bundleType}`).includes('bundle.group'),
    },
  ];

  const infoHelpTexts = [
    translate ? translate('bundle_details.utils.quick_setup') : texts?.utils.quick_setup,
    translate
      ? translate('bundle_details.utils.no_additional_charges')
      : texts?.utils.no_additional_charges,
    translate
      ? translate('bundle_details.utils.immediate_delivery')
      : texts?.utils.immediate_delivery,
    translate ? translate('bundle_details.utils.share_internet') : texts?.utils.share_internet,
    translate
      ? translate('bundle_details.utils.compatibility_esim')
      : texts?.utils.compatibility_esim,
    translate ? translate('bundle_details.utils.connect_social') : texts?.utils.connect_social,
    translate ? translate('bundle_details.utils.recieve_all_sms') : texts?.utils.recieve_all_sms,
  ];

  // Primeros 3 elementos
  const firstThree = infoHelpTexts.slice(0, 4);

  // Últimos 2 elementos
  const lastTwo = infoHelpTexts.slice(4);

  return (
    <Modal open={openModal} onClose={handleClose} width="35%" id="modal-detail-all">
      <>
        <Box height="100%">
          <Box>
            <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box justifyContent="space-around" height="100%">
            <Box>
              <Box direction="row" gap="10px" alignItems="center" mb="10px">
                {!isRegional ? (
                  <StyledEsimCardFlag
                    src={`https://flagsapi.com/${bundle.countries[0].iso}/flat/64.png`}
                  />
                ) : (
                  <StyledEsimCardFlag
                    src={`https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg`}
                  />
                )}

                <Text fontWeight="600" fontSize="1.1rem">
                  {bundle.countries[0].name}
                </Text>
              </Box>
            </Box>
            <Box width="100%" gap="10px">
              <Divider orientation="horizontal" />
              {bundleDetailData.map(({ title, icon, value, show }, index) => {
                if (show) {
                  return null;
                }
                return (
                  <>
                    <Box
                      key={title}
                      direction="row"
                      gap="10px"
                      justifyContent="space-between"
                      width="100%"
                    >
                      <Box direction="row" alignItems="center" gap="10px">
                        {icon}
                        <Text fontWeight="600">{title}:</Text>
                      </Box>
                      <Box direction="row" gap="5px">
                        {typeof value === 'string' && <Text>{value}</Text>}
                        {typeof value === 'object' && value}
                      </Box>
                    </Box>
                    <Divider orientation="horizontal" />
                    {title === 'Roaming' && bundle.roamingEnabled.length >= 1 && (
                      <Accordion accordionTitle="Paises">
                        <Box
                          direction="row"
                          flexWrap="wrap"
                          gap="5px"
                          alignItems="center"
                          justifyContent="flex-start"
                        >
                          {bundle.roamingEnabled.map((country: any, index: number) => {
                            return (
                              <>
                                <Text
                                  key={`${country.iso}-index`}
                                  fontSize="0.85rem"
                                  fontWeight="400"
                                >
                                  {country.name}
                                  {bundle.roamingEnabled.length - 1 !== index && <>, </>}
                                </Text>
                              </>
                            );
                          })}
                        </Box>
                      </Accordion>
                    )}
                  </>
                );
              })}
            </Box>
            <Box direction="row" marginTop="20px" width="100%">
              <Box width="50%" gap="10px">
                {firstThree.map((text: string, index: number) => {
                  return (
                    <>
                      <Text key={index} fontSize="0.75rem" fontWeight="500">
                        {text}
                      </Text>
                    </>
                  );
                })}
                <Box width="90%" mt={2}>
                  <Button
                    onClick={handleCompatibilityModalOpen}
                    variant="outlined"
                    color="inherit"
                    size="small"
                    sx={{
                      textTransform: 'capitalize',
                    }}
                  >
                    {translate('bundle_details.utils.check_compatibility')}
                    <MobileFriendlyIcon fontSize="inherit" />
                  </Button>
                </Box>
              </Box>
              <Box width="50%" gap="10px">
                {lastTwo.map((text: string, index: number) => {
                  return (
                    <>
                      <Text key={index} fontSize="0.75rem" fontWeight="500">
                        {text}
                      </Text>
                    </>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Box>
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
      </>
    </Modal>
  );
};

export default BundleCardModal;
