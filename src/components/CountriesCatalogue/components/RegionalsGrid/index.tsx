'use client';
import React, { useEffect, useMemo, useState } from 'react';
import { useGetCountries } from '~/hooks';
import { Box } from '~/components/mui';
import CountryCard from '~/components/PlanesPage/components/CountryCard';
import { StyledResult } from '~/components/PlanesPage/styles';

interface Props {
  translate?: any;
  lang?: string;
}

const GLOBAL_FLAG = 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg';

const RegionalsGrid: React.FC<Props> = ({ translate, lang }) => {
  const { handleGetRegionsAvailability } = useGetCountries();
  const [regionsAvailability, setRegionsAvailability] = useState<
    { code: string; enabled: boolean; unavailableMessage?: string | null }[]
  >([]);

  useEffect(() => {
    handleGetRegionsAvailability().then(data => {
      console.log('[RegionalsGrid] regionsAvailability:', data);
      setRegionsAvailability(data);
    });
  }, []);

  const baseRegions = [
    {
      country: { iso: 'Asia', name: 'Asia', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg' },
    },
    {
      country: { iso: 'Africa', name: 'África', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Africa_b26665f721.jpg' },
    },
    {
      country: { iso: 'Caribbean', name: translate('content_home.caribbean'), flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/caribbean_d870510bf6.jpg' },
    },
    {
      country: { iso: 'Europe', name: translate('content_home.europe'), flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg' },
    },
    {
      country: { iso: 'North America', name: translate('content_home.north_america'), flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/North_America_d4a5bf38b2.jpg' },
    },
    {
      country: { iso: 'South America', name: translate('content_home.south_america'), flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Latin_America_5756634b60.jpg' },
    },
    {
      country: { iso: 'Oceania', name: 'Oceania', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Oceania_1707ff1a4a.jpg' },
    },
    {
      country: { iso: 'Americas + US + CA', name: 'Americas + US + CA', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Latin_America_5756634b60.jpg' },
    },
    {
      country: { iso: 'Europe + USA', name: 'Europe + USA', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg' },
    },
    {
      country: { iso: 'Europe + USA + Business Hubs', name: 'Europe + USA + Business Hubs', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg' },
    },
    {
      country: { iso: 'South East Europe', name: 'South East Europe', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg' },
    },
    {
      country: { iso: 'Middle East', name: 'Middle East', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg' },
    },
    {
      country: { iso: 'CENAM', name: 'Central America', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/caribbean_d870510bf6.jpg' },
    },
    {
      country: { iso: 'CIS', name: 'CIS', flag: GLOBAL_FLAG },
      extra: { imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg' },
    },
    {
      country: { iso: 'Global', name: 'Global', flag: GLOBAL_FLAG },
      extra: { imageUrl: GLOBAL_FLAG },
    },
  ];

  const dataOptionRegion = useMemo(() => {
    return baseRegions.map(item => {
      const availability = regionsAvailability.find(r => r.code === item.country.iso);
      if (!availability) return item;
      return {
        ...item,
        country: {
          ...item.country,
          enabled: availability.enabled,
          unavailableMessage: availability.unavailableMessage,
        },
      };
    });
  }, [regionsAvailability]);

  return (
    <Box
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '50px',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '50px',
      }}
    >
      <StyledResult>
        {dataOptionRegion.map((country: any, index: number) => (
          <CountryCard
            country={{
              ...country.country,
              iso: `${country.country.iso}?region=true`,
            }}
            lowestPriceBundle={{
              ...country.extra,
              desp: 'Regional eSIMs',
            }}
            key={index}
            translate={translate}
            lang={lang}
            isRegional
          />
        ))}
      </StyledResult>
    </Box>
  );
};

export default RegionalsGrid;
