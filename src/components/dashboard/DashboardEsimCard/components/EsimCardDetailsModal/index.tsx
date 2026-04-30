import CloseIcon from '@mui/icons-material/Close';
import { Divider, IconButton } from '@mui/material';
import React from 'react';
import { Box, Loader, Modal } from '~/components/mui';
import { useGetEsimById } from '~/hooks';
import EsimCardDetailConsumeChart from '../EsimCardDetailConsumeChart';
import EsimCardDetailHeader from '../EsimCardDetailHeader';
import EsimCardDetailInstallation from '../EsimCardDetailInstallation';
import EsimCardDetailOrden from '../EsimCardDetailOrden';
import EsimCardRoaming from '../EsimCardRoaming';

interface Props {
  openModal: boolean;
  handleClose: () => void;
  esimData: any;
}

const EsimCardDetailsModal: React.FC<Props> = ({ openModal, handleClose, esimData }) => {
  const { esimById, loading } = useGetEsimById(esimData.id);

  return (
    <>
      <Modal open={openModal} onClose={handleClose}>
        <>
          <Box>
            <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          {loading ? (
            <Loader />
          ) : (
            <Box gap="10px">
              <Box gap="10px">
                <EsimCardDetailHeader
                  bundle={esimById?.esimProviderBundleName}
                  countryFlag={esimData.countryFlag}
                  country={esimData.country}
                  showState={esimById?.bundles[0]?.bundleState as any}
                  providerReferenceId={esimById?.esimProviderReference as any}
                  isHeart={true}
                />

                <Divider orientation="horizontal" />
              </Box>

              <Box>
                <EsimCardDetailConsumeChart bundle={esimById?.bundles} />
              </Box>

              <Divider orientation="horizontal" />

              <Box
                sx={
                  esimById?.bundles?.[0]?.bundleState === 'expired'
                    ? {
                        opacity: 0.5,
                        filter: 'grayscale(100%)',
                        pointerEvents: 'none',
                        transition: 'all 0.3s ease-in-out',
                      }
                    : {}
                }
              >
                <EsimCardDetailOrden
                  order={{
                    date: esimById?.created_at,
                    iccid: esimById?.esimProviderId,
                    id: esimById?.order?.buy_order,
                    total: esimById?.order?.total,
                  }}
                />
              </Box>

              <Box
                sx={
                  esimById?.bundles?.[0]?.bundleState === 'expired'
                    ? {
                        opacity: 0.5,
                        filter: 'grayscale(100%)',
                        pointerEvents: 'none',
                        transition: 'all 0.3s ease-in-out',
                      }
                    : {}
                }
              >
                <EsimCardDetailInstallation
                  esimProviderReference={esimById?.esimProviderReference as string}
                  disabled={esimById?.bundles?.[0]?.bundleState === 'expired'}
                />
              </Box>

              <Box>
                <EsimCardRoaming roaming={esimById?.roaming} />
              </Box>
            </Box>
          )}
        </>
      </Modal>
    </>
  );
};

export default EsimCardDetailsModal;
