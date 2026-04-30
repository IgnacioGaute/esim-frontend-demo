import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CellTowerIcon from '@mui/icons-material/CellTower';
import CellWifiIcon from '@mui/icons-material/CellWifi';
import CloseIcon from '@mui/icons-material/Close';
import ImportExportIcon from '@mui/icons-material/ImportExport';
import { Divider, IconButton } from '@mui/material';
import React, { ReactElement } from 'react';
import { Accordion, Box, Modal, Text } from '~/components/mui';
import { QuantityInput } from '~/components/PlanActions/components';
import { AddToShoppingCart } from '~/components/shoppingCart';
import { useTranslateSite } from '~/hooks';
import { Bundle } from '~/types/bundle';
import {
  StyledAddToCartContainer,
  StyledButtonContainer,
  StyledEsimCardFlag,
  StyledQtyContainer,
} from './styles';

interface Props {
  openModal: boolean;
  handleClose: () => void;
  bundle: Bundle;
}

type BundleDetailData = BundleDetail[];

type BundleDetail = {
  value: string;
  title: string;
  icon: ReactElement;
};

const BundleCardModal: React.FC<Props> = ({ openModal, handleClose, bundle }) => {
  const { translate } = useTranslateSite();

  const bundleDetailData: BundleDetailData = [
    {
      value: bundle.unlimited ? translate('bundle_details.data.value') : `${bundle.dataAmount} MB`,
      title: translate('bundle_details.data.field'),
      icon: <ImportExportIcon />,
    },
    {
      value: `${bundle.duration} ${
        bundle.duration > 1
          ? `${translate('bundle_details.validity.is_days')}`
          : `${translate('bundle_details.validity.is_day')}`
      }`,
      title: translate('bundle_details.validity.field'),
      icon: <CalendarMonthIcon />,
    },
    {
      value: `${bundle.speed?.join(', ')}`,
      title: translate('bundle_details.red.field'),
      icon: <CellWifiIcon />,
    },
    {
      value: `${
        bundle.roamingEnabled.length >= 1
          ? `${translate('bundle_details.roaming.is_valid')}`
          : `${translate('bundle_details.roaming.is_not_valid')}`
      }`,
      title: translate('bundle_details.roaming.field'),
      icon: <CellTowerIcon />,
    },
  ];

  const infoHelpTexts = [
    translate('bundle_details.utils.quick_setup'),
    translate('bundle_details.utils.no_additional_charges'),
    translate('bundle_details.utils.immediate_delivery'),
    translate('bundle_details.utils.share_internet'),
    translate('bundle_details.utils.keep_apps_number'),
  ];

  // Primeros 3 elementos
  const firstThree = infoHelpTexts.slice(0, 3);

  // Últimos 2 elementos
  const lastTwo = infoHelpTexts.slice(3);

  return (
    <Modal open={openModal} onClose={handleClose} width="30%">
      <>
        <Box height="100%">
          <Box>
            <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box justifyContent="space-around" height="100%">
            <Box>
              <Box direction="row" gap="10px" alignItems="center">
                <StyledEsimCardFlag
                  src={`https://flagsapi.com/${bundle.countries[0].iso}/flat/64.png`}
                />
                <Text fontWeight="600" fontSize="1.1rem">
                  {bundle.countries[0].name}
                </Text>
              </Box>
            </Box>
            <Box width="100%" gap="10px">
              <Divider orientation="horizontal" />
              {bundleDetailData.map(({ title, icon, value }, index) => {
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
                        <Text>{value}</Text>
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
            <AddToShoppingCart onClick={handleClose} />
          </StyledButtonContainer>
        </StyledAddToCartContainer>
      </>
    </Modal>
  );
};

export default BundleCardModal;
