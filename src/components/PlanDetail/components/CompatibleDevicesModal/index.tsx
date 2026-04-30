'use client';
import CloseIcon from '@mui/icons-material/Close';
import MobileFriendlyIcon from '@mui/icons-material/MobileFriendly';
import { IconButton, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { Accordion, Box, Modal, Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';
import esimCompatible from '../../../../../public/mocks/esim-compatibles.json';
import { StyledCheckButton } from './styles';

interface Model {
  name: string;
  max_eSIMs: number;
}

interface Brand {
  brand: string;
  models: Model[];
}

const CompatibleDevicesModal = () => {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { translate } = useTranslateSite('compatible_devices');
  const [brands, setBrands] = useState<Brand[]>(esimCompatible.eSims);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleSearch = (query: string) => {
    const toLowerQuery = query.toLowerCase();

    // Filtra por marca o modelos
    const filteredBrands = esimCompatible.eSims
      .filter((brand: Brand) => {
        const brandMatch = brand.brand.toLowerCase().includes(toLowerQuery);
        const filteredModels = brand.models.filter(model =>
          model.name.toLowerCase().includes(toLowerQuery)
        );

        return brandMatch || filteredModels.length > 0;
      })
      .map((brand: Brand) => ({
        ...brand,
        models: brand.models.filter(model => model.name.toLowerCase().includes(toLowerQuery)),
      }));

    setBrands(filteredBrands);
    setSearchQuery(query);
  };

  return (
    <>
      <StyledCheckButton variant="contained" onClick={handleOpen}>
        {translate('button_title')}
        <MobileFriendlyIcon fontSize="small" />
      </StyledCheckButton>
      {open && (
        <Modal open={open} onClose={handleClose} width="30%" height="80%">
          <Box>
            <Box>
              <IconButton sx={{ alignSelf: 'flex-end' }} onClick={handleClose}>
                <CloseIcon />
              </IconButton>
            </Box>
            <Box gap="20px;">
              <Typography id="modal-title" fontSize="1.4rem" fontWeight="600" textAlign="center">
                {translate('modal_title')}
              </Typography>

              <TextField
                variant="outlined"
                placeholder={translate('input_placeholder')}
                value={searchQuery}
                onChange={e => handleSearch(e.target.value)}
                fullWidth
                margin="normal"
              />
              {brands.length === 0 ? (
                <Box width="100%" height="200px" alignItems="center" justifyContent="center">
                  <Text>{translate('device_not_found')}</Text>
                </Box>
              ) : (
                <Box gap="10px">
                  {brands.map((brand, index) => (
                    <Accordion accordionTitle={brand.brand} key={index}>
                      {brand.models.map((model, modelIndex) => (
                        <Box gap="5px" key={modelIndex}>
                          <Text fontWeight="600">{model.name}</Text>

                          {/* <EsimCardDetailField
                            copyToClipboard
                            field={translate('modal_title')}
                            value={model.name}
                          /> */}
                          {/* <Divider orientation="horizontal" /> */}
                          {/* <EsimCardDetailField
                            field={translate('max_esims')}
                            value={model.max_eSIMs}
                          /> */}
                        </Box>
                      ))}
                    </Accordion>
                  ))}
                </Box>
              )}
            </Box>
          </Box>
        </Modal>
      )}
    </>
  );
};

export default CompatibleDevicesModal;
