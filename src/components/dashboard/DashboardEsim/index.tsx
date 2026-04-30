'use client';
import { Box, Loader, Text } from '~/components/mui';
import { useGetUserEsims, useTranslateSite } from '~/hooks';
import SearchBundlesInput from '../../SearchBundlesInput';
import DashboardEsimCard from '../DashboardEsimCard';
import { EsimInfoContainer, EsimInfoContent, EsimInfoHeader } from './styles';

const DashboardEsim: React.FC = () => {
  const { esimsData, loading } = useGetUserEsims();
  const { translate, lang } = useTranslateSite();

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <EsimInfoContainer>
          <EsimInfoHeader>{translate('dashboard_esim.header')}</EsimInfoHeader>

          {esimsData.length >= 1 ? (
            <EsimInfoContent>
              {esimsData.map((e: any) => (
                <DashboardEsimCard key={e.id} esim={e} />
              ))}
            </EsimInfoContent>
          ) : (
            <Box sx={{ width: '100%', textAlign: 'center', mt: 4 }}>
              <Text fontSize="0.95rem" sx={{ mb: 2 }}>
                {translate('dashboard_esim.no_esims')}
              </Text>

              {/* Wrapper centrado. Forzamos al hijo (StyledInputContainer) su ancho con !important */}
              <Box
                sx={{
                  width: '100%',
                  mx: 'auto',
                  px: { xs: 2, md: 0 },

                  '& > *': {
                    width: '100% !important',
                    maxWidth: {
                      xs: '100% !important',
                      sm: '640px !important',
                      md: '760px !important',
                    },
                    margin: '0 auto !important',
                  },

                  '& .MuiAutocomplete-root, & .MuiTextField-root, & .MuiInputBase-root': {
                    width: '100% !important',
                  },
                }}
              >
                <SearchBundlesInput lang={lang} translate={translate} />
              </Box>
            </Box>
          )}
        </EsimInfoContainer>
      )}
    </>
  );
};

export default DashboardEsim;
