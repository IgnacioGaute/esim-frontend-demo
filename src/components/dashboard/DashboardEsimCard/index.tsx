'use client';
import { Divider } from '@mui/material';
import React from 'react';
import { Box, Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';
import { getCountryByBundleName } from '~/libs/getCountryByBundleName';
import { EsimCard } from '~/types/esim';
import { EsimCardDetailHeader, EsimCardDetailsModal } from './components';
import { StyledEsimCardCButton, StyledEsimCardContainer } from './styles';

interface Props {
  esim: EsimCard;
}

const noBtnQr = ['depleted', 'expired', 'revoked', 'lapsed'];

const DashboardEsimCard: React.FC<Props> = ({ esim }) => {
  const [openModal, setOpenModal] = React.useState<boolean>(false);
  const { translate } = useTranslateSite();

  const handleOpenModal = () => setOpenModal(true);
  const handleCloseModal = () => setOpenModal(false);

  let defaultCountryInfo = esim;

  const dataOptionRegion = [
    {
      value: 'Asia',
      name: 'Asia',
    },
    {
      value: 'Africa',
      name: 'África',
    },
    {
      value: 'Caribbean',
      name: translate('content_home.caribbean'),
    },
    {
      value: 'Europe+',
      name: translate('content_home.europe'),
    },
    {
      value: 'North America',
      name: translate('content_home.north_america'),
    },
    {
      value: 'LATAM',
      name: 'LATAM',
    },
    {
      value: 'South America',
      name: translate('content_home.south_america'),
    },
    {
      value: 'Oceania',
      name: 'Oceania',
    },
  ];

  if (!esim.country)
    defaultCountryInfo = { ...esim, ...getCountryByBundleName(esim.esimProviderBundleName) };

  console.log({ esim, defaultCountryInfo });

  if (!defaultCountryInfo.country) {
    const split =
      esim?.bundles && esim.bundles.length > 0
        ? esim.bundles[0].description.split(', ').reverse()
        : [];

    defaultCountryInfo.country = dataOptionRegion.find(item =>
      split.find(value => item.value.toLocaleLowerCase() === value.toLocaleLowerCase())
    )?.name;

    console.log({ country: defaultCountryInfo.country });
  }

  const isBtnInstallOrQr = esim.bundles
    ? esim?.bundles?.some(item =>
        noBtnQr.some(
          value => value.toLocaleLowerCase().trim() === item.bundleState.toLocaleLowerCase().trim()
        )
          ? false
          : true
      )
    : true;

  return (
    <>
      <StyledEsimCardContainer onClick={handleOpenModal}>
        <EsimCardDetailHeader
          bundle={defaultCountryInfo.esimProviderBundleName}
          countryFlag={defaultCountryInfo.countryFlag as string}
          country={defaultCountryInfo.country as string}
          showBtnQR={isBtnInstallOrQr}
        />
        <Divider orientation="horizontal" />
        <Box direction="row" justifyContent="space-between" alignItems="center">
          <Box>{esim?.order?.total && <Text fontWeight="700">US$ {esim?.order?.total}</Text>}</Box>
          {/* <EsimCardBundleState state={showState as string} /> */}
          {isBtnInstallOrQr && (
            <StyledEsimCardCButton>
              {translate('user_dashboard.esim_card.install_esim')}
            </StyledEsimCardCButton>
          )}
        </Box>
      </StyledEsimCardContainer>
      {openModal && (
        <EsimCardDetailsModal
          openModal={openModal}
          handleClose={handleCloseModal}
          esimData={defaultCountryInfo}
        />
      )}
    </>
  );
};

export default DashboardEsimCard;
