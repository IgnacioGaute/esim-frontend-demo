'use client';
import React, { useEffect } from 'react';
import useGetCountries from '~/hooks/useGetCountries';
import { DestinationButton } from './components';
import {
  StyledCountriesPopularContainer,
  StyledPopularContainer,
  StyledPopularCountryCard,
  StyledPopularCountryInfo,
  StyledPopularCountryName,
  StyledPopularCountryP,
  StyledPopularDescription,
  StyledPopularFlag,
  StyledPopularHeading,
} from './styles';

interface PopularDestinationsProps {
  translate?: any;
  lang?: string;
}

const PopularDestinations: React.FC<PopularDestinationsProps> = ({ translate, lang }) => {
  const { countries, handleFindCountriesByParams } = useGetCountries();

  useEffect(() => {
    handleFindCountriesByParams({ lenguage: (lang || '').toUpperCase() });
  }, []);

  return (
    <StyledPopularContainer>
      <StyledPopularHeading>
        {translate ? translate('popular_destinations.heading') : 'Los destinos más Populares'}
      </StyledPopularHeading>
      <StyledPopularDescription>
        {translate
          ? translate('popular_destinations.description')
          : 'Elige tu destino y un plan de datos acorde a tus necesidades.'}
      </StyledPopularDescription>
      <StyledCountriesPopularContainer>
        <StyledCountriesPopularContainer>
          {countries.slice(0, 10).map(country => {
            return (
              <StyledPopularCountryCard
                key={country.iso}
                href={translate ? `/plan/${country.iso}` : `/reseller/plan/${country.iso}`}
              >
                <StyledPopularFlag
                  src={country.flag}
                  alt={translate ? translate(`popular_destinations.${country.name}`) : country.name}
                />
                <StyledPopularCountryInfo>
                  <StyledPopularCountryP>eSIM</StyledPopularCountryP>{' '}
                  <StyledPopularCountryName>
                    {country.name}
                    {/* {translate
                      ? translate(`popular_destinations.${country.name}`)
                      : countryList[country.iso as keyof typeof countryList]} */}
                  </StyledPopularCountryName>
                </StyledPopularCountryInfo>
              </StyledPopularCountryCard>
            );
          })}
        </StyledCountriesPopularContainer>
        <DestinationButton translate={translate} />
      </StyledCountriesPopularContainer>
    </StyledPopularContainer>
  );
};

export default PopularDestinations;
