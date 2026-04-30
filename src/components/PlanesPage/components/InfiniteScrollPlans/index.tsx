'use client';
import React from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import { Box, Loader } from '~/components/mui';
import { StyledResult } from '../../styles';
import CountryCard from '../CountryCard';

interface Props {
  countriesLength: any;
  hasNextPage: any;
  fetchNextPage: any;
  data: any;
  translate?: any;
  lang?: string;
}

const InfiniteScrollPlans: React.FC<Props> = ({
  countriesLength,
  hasNextPage,
  fetchNextPage,
  data,
  translate,
  lang,
}) => {
  return (
    <InfiniteScroll
      dataLength={countriesLength ? countriesLength.length : 0}
      next={fetchNextPage}
      hasMore={hasNextPage}
      loader={
        <Box marginBottom="50px">
          <Loader />
        </Box>
      }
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
        {data?.pages.map((page: any) => {
          return (
            <>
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
                    key={index}
                    translate={translate}
                    lang={lang}
                  />
                );
              })}
            </>
          );
        })}
      </StyledResult>
    </InfiniteScroll>
  );
};

export default InfiniteScrollPlans;
