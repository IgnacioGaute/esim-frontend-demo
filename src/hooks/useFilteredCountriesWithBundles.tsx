'use client';
import { useSearchParams } from 'next/navigation';
import React from 'react';
import useGetBundles from '~/hooks/useGetBundles';
import { countriesPagination } from '~/libs/countriesPagination';
import useGetCountries from './useGetCountries';

const useFilteredCountriesWithBundles = ({ lang }: { lang: string }) => {
  const { countries, handleFindCountriesByParams, handleLoadCountries } = useGetCountries();
  const { bundles, loading, fetchBundles } = useGetBundles();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search');
  let regionQuery = searchParams.get('region');
  regionQuery =
    (regionQuery && regionQuery === 'North America') || regionQuery === 'South America'
      ? 'Americas'
      : regionQuery;

  const getCountries = async (pageParam: any = 1) => {
    if (!searchQuery) {
      const loadCountries = await handleLoadCountries({
        lenguage: lang,
        continent: regionQuery || undefined,
      });

      const countriesPaginationData = countriesPagination(loadCountries, pageParam);

      const getIso = countriesPaginationData.data.map(country => {
        return country.iso;
      });

      const joinIso = getIso.join(',');
      const bundlesRes = await fetchBundles(joinIso);

      return {
        data: { countries: countriesPaginationData.data, bundles: bundlesRes },
        prevOffset: pageParam,
        count: countriesPaginationData.count,
      };
    }
    return {
      data: { countries: [], bundles: [] },
      prevOffset: 1,
      count: 0,
    };
  };

  React.useEffect(() => {
    if (searchQuery) {
      handleFindCountriesByParams({ search: searchQuery });
      const getIso = countries.map(country => {
        return country.iso;
      });

      const joinIso = getIso.join(',');
      fetchBundles(joinIso);
    }
  }, [searchQuery]);

  React.useEffect(() => {
    if (regionQuery) {
      handleFindCountriesByParams({ continent: regionQuery });
    }
  }, [regionQuery]);

  return {
    searchQuery,
    bundles,
    loading,
    countries,
    getCountries,
  };
};

export default useFilteredCountriesWithBundles;
