'use client';
import { Close, Devices, Search } from '@mui/icons-material';
import { IconButton, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import { Box, Modal, Text } from '~/components/mui';
import { useCompatibilityModal, useTranslateSite } from '~/hooks';
import esimCompatible from '../../../public/mocks/esim-compatibles.json';

interface Model {
  name: string;
  max_eSIMs: number;
}

interface Brand {
  brand: string;
  models: Model[];
}

const CompatibleModal: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { translate } = useTranslateSite('compatible_devices');
  const [brands, setBrands] = useState<Brand[]>(esimCompatible.eSims);
  const { isCompatibilityModalOpen, handleCompatibilityModalClose } = useCompatibilityModal();

  const handleSearch = (query: string) => {
    const q = query.toLowerCase();
    const filtered = esimCompatible.eSims
      .filter((brand: Brand) => {
        const brandMatch = brand.brand.toLowerCase().includes(q);
        const filteredModels = brand.models.filter(m => m.name.toLowerCase().includes(q));
        if (brandMatch) return true;
        if (filteredModels.length > 0) return true;
        return false;
      })
      .map((brand: Brand) => {
        const brandMatch = brand.brand.toLowerCase().includes(q);
        const filteredModels = brand.models.filter(m => m.name.toLowerCase().includes(q));
        if (brandMatch) return brand;
        if (filteredModels.length > 0) return { ...brand, models: filteredModels };
        return brand;
      });

    setBrands(filtered);
    setSearchQuery(query);
  };

  return (
    <>
      <Modal
        open={isCompatibilityModalOpen}
        onClose={handleCompatibilityModalClose}
        width="30%"
        height="80%"
      >
        <Box>
          <Box
            display="flex"
            flexDirection="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Box display="flex" flexDirection="row" gap={2} alignItems="center">
              <Devices fontSize="large" />
              <Typography fontSize="1.4rem" fontWeight={600}>
                {translate('modal_title')}
              </Typography>
            </Box>
            <IconButton onClick={handleCompatibilityModalClose}>
              <Close />
            </IconButton>
          </Box>

          <Box gap="20px;">
            <TextField
              variant="outlined"
              placeholder={translate('input_placeholder')}
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              fullWidth
              margin="normal"
              InputProps={{
                endAdornment: (
                  <Box>
                    <IconButton style={{ backgroundColor: 'rgba(0, 0, 0, 0.54)', color: '#fff' }}>
                      <Search />
                    </IconButton>
                  </Box>
                ),
              }}
            />

            {searchQuery === '' && (
              <Box width="100%" height="200px" alignItems="center" justifyContent="center">
                <img src="/images/search_2838674.png" height={48} width={48} />
              </Box>
            )}

            {brands.length === 0 ? (
              <Box width="100%" height="200px" alignItems="center" justifyContent="center">
                <Text>{translate('device_not_found')}</Text>
              </Box>
            ) : (
              searchQuery !== '' && (
                <Box gap="10px">
                  {brands.map((brand, index) => (
                    <React.Fragment key={index}>
                      {brand.models.length === 0 && (
                        <Text padding={2}>{translate('device_not_found')}</Text>
                      )}
                      {brand.models.map((model, modelIndex) => (
                        <Box gap="5px" key={`${brand.brand}-${model.name}-${modelIndex}`}>
                          <Text fontWeight="600">{`${brand.brand} ${model.name}`}</Text>
                        </Box>
                      ))}
                    </React.Fragment>
                  ))}
                </Box>
              )
            )}
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default CompatibleModal;
