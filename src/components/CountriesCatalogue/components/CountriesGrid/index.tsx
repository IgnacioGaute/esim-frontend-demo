'use client';
import React from 'react';
import { Box } from '~/components/mui';
import { StyledResult } from '~/components/PlanesPage/styles';
import CountryCard from '~/components/PlanesPage/components/CountryCard';

interface Props {
  data: any;
  translate?: any;
  lang?: string;
}

const CountriesGrid: React.FC<Props> = ({ data, translate, lang }) => {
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
        {data?.pages.map((page: any, pageIndex: number) => {
          return (
            <React.Fragment key={pageIndex}>
              {page.data.countries.map((country: any, index: number) => {
                const relatedBundles = page.data.bundles
                  .filter((bundle: any) =>
                    bundle.countries.some((bCountry: any) => bCountry.iso === country.iso)
                  )
                  .filter((bundle: any) => bundle.imageUrl && bundle.price);

                relatedBundles.sort((a: any, b: any) => a.price - b.price);

                const lowestPriceBundle = relatedBundles[0];

                if (!lowestPriceBundle) return null;

                return (
                  <CountryCard
                    country={country}
                    lowestPriceBundle={lowestPriceBundle}
                    key={`${pageIndex}-${index}`}
                    translate={translate}
                    lang={lang}
                  />
                );
              })}
            </React.Fragment>
          );
        })}
      </StyledResult>
    </Box>
  );
};

export default CountriesGrid;