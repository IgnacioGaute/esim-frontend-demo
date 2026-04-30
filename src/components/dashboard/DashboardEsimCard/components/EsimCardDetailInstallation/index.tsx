'use client';
import Image from 'next/image';
import React from 'react';
import { Accordion, Box } from '~/components/mui';
import { useGetEsimInstallation, useTranslateSite } from '~/hooks';
import EsimCardDetailField from '../EsimCardDetailField';
import { StyledQrHeaderDetail } from './styles';

interface Props {
  esimProviderReference: string;
  disabled?: boolean;
}

const EsimCardDetailInstallation: React.FC<Props> = ({
  esimProviderReference,
  disabled = false,
}) => {
  const { translate } = useTranslateSite();
  const { esimInstallation, loading } = useGetEsimInstallation(esimProviderReference);

  return (
    <Accordion
      accordionTitle={translate('esim_card_detail.installation_data')}
      loading={loading}
      sx={
        disabled
          ? {
              opacity: 0.5,
              filter: 'grayscale(100%)',
              pointerEvents: 'none',
              transition: 'all 0.3s ease-in-out',
            }
          : {}
      }
    >
      <Box gap="20px">
        <Box gap="10px">
          <StyledQrHeaderDetail>{translate('esim_card_detail.with_qr')}</StyledQrHeaderDetail>
          <Box position="relative" width="200px" height="200px" alignSelf="center">
            <Image src={esimInstallation?.qr_url} alt="Qr code" fill />
          </Box>
        </Box>
        <EsimCardDetailField value={esimInstallation?.matchingId} copyToClipboard />
        <EsimCardDetailField value={esimInstallation?.rspUrl} copyToClipboard />
      </Box>
    </Accordion>
  );
};

export default EsimCardDetailInstallation;
