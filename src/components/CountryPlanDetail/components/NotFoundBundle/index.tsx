import { Divider } from '@mui/material';
import React from 'react';
import { Box, Text } from '~/components/mui';
import PopularDestinations from '~/components/PopularDestinations';

interface Props {
  countryFlag: string;
  translate: any;
}

const NotFoundBundle: React.FC<Props> = ({ countryFlag, translate }) => {
  return (
    <Box height="auto" justifyContent="center" gap="20px" alignItems="center" marginTop="20px">
      <Box width="50%">
        <Text textAlign="center" fontSize="1.5rem" fontWeight="500">
          {translate ? translate('plan_detail.not_found_bundle') : 'No se encontró el plan'}
        </Text>
        <Divider orientation="horizontal" />
      </Box>

      <Box maxWidth="50%" width="50%">
        <PopularDestinations />
      </Box>
    </Box>
  );
};

export default NotFoundBundle;
