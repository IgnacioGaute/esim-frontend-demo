'use client';

import React from 'react';
import { StyledBox, StyledBoxContainer } from './styles';
import Box from '~/components/mui/Box';
import Text from '~/components/mui/Text';

interface Props {}

const DashboardHome: React.FC<Props> = () => {
  return (
    <Box width="100%" height="100%" justifyContent="space-between" direction="row">
      <Box width="100%" direction="column" gap="20px">
        <StyledBox>
          <StyledBoxContainer paddingLeft="20px">
            <Text fontSize="1.5rem" fontWeight="700">
              ¡Bienvenido!
            </Text>
            <Text fontSize="1.5rem" fontWeight="700">
              Aqui puedes ver toda la información de tu cuenta de Airtime
            </Text>
            <Text fontSize="1.5rem" fontWeight="700">
              Disfruta de tu viaje.
            </Text>
          </StyledBoxContainer>
        </StyledBox>
      </Box>
    </Box>
  );
};

export default DashboardHome;
