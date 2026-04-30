import React from 'react';
import { Accordion, Box, Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';

interface Props {
  roaming: any[];
}

const EsimCardRoaming: React.FC<Props> = ({ roaming }) => {
  const { translate } = useTranslateSite();
  const accordionTitle = roaming.length >= 1 ? 'Roaming' : translate('roaming.roaming_text');

  return (
    <Accordion accordionTitle={accordionTitle} disabled={roaming.length === 0}>
      <Box gap="20px">
        <Box direction="row" gap="10px" flexWrap="wrap">
          {roaming.map((country: any) => {
            console.log(country);
            return (
              <Text key={country.name} fontSize="1.125rem" fontWeight="600">
                {country.country.name} {/* TEST */}
              </Text>
            );
          })}
        </Box>
      </Box>
    </Accordion>
  );
};

export default EsimCardRoaming;
