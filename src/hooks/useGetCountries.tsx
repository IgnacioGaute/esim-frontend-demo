'use client';
import React from 'react';
import { airtimeCountriesEndpoint } from '~/consts/airtimeCountriesEndpoint';
import { urlObjParams } from '~/libs/urlObjParams';
import useResellerStore from '~/stores/resellerStore';
import useAxios from './useAxios';

export interface CountryItem {
  search?: string | null;
  continent?: string;
  iso?: string | string[];
  lenguage?: string;
  enabled?: boolean;
  unavailableMessage?: string | null;
  name?: string;
  flag?: string;
}

export interface FindCountriesByParams {
  search?: string | null;
  continent?: string;
  iso?: string | string[];
  lenguage?: string;
}

export interface LoadAllCountries {
  continent?: string;
  lenguage?: string;
}

const useGetCountries = () => {
  const { requests } = useAxios();
  const [countries, setCountries] = React.useState<any[]>([]);
  const { isResllerSite, referralCode } = useResellerStore();

  const handleFindCountriesByParams = async (params?: FindCountriesByParams) => {
    const finalParams = isResllerSite
      ? { ...params, default: params?.search ? undefined : true }
      : params;

    const urlParams = urlObjParams(finalParams);

    const headers: any = {
      'Content-Type': 'application/json',
    };

    if (isResllerSite && referralCode) headers['x-referrer-code'] = referralCode;

    return await requests({
      method: 'GET',
      url: `${airtimeCountriesEndpoint}?${urlParams ? urlParams : ''}`,
      headers,
    })
      .then(res => {
        setCountries(res.data.data);
        return res.data.data;
      })
      .catch(error => {
        console.log(error);
        return [];
      });
  };

  const handleLoadCountries = async (params?: LoadAllCountries) => {
    const headers: any = {
      'Content-Type': 'application/json',
    };

    if (isResllerSite && referralCode) headers['x-referrer-code'] = referralCode;

    return await requests({
      method: 'GET',
      url: `${airtimeCountriesEndpoint}?${
        params?.continent ? `continent=${params.continent}` : 'default=true'
      }${params?.lenguage ? `&lenguage=${params?.lenguage.toUpperCase()}` : ''}`,
      headers,
    })
      .then(res => {
        return res.data.data;
      })
      .catch(error => {
        console.log(error);
        return [];
      });
  };

  const handleGetRegionsAvailability = async (): Promise<
    { code: string; enabled: boolean; unavailableMessage?: string | null }[]
  > => {
    return await requests({
      method: 'GET',
      url: `${airtimeCountriesEndpoint}/regions/availability`,
      headers: { 'Content-Type': 'application/json' },
    })
      .then(res => {
        const raw = res.data.data ?? res.data;
        console.log('[handleGetRegionsAvailability] raw response:', raw);
        // Normalize: support both {code} and {iso} field names
        const items = Array.isArray(raw) ? raw : [];
        return items.map((item: any) => ({
          code: item.code ?? item.iso,
          enabled: item.enabled,
          unavailableMessage: item.unavailableMessage ?? null,
        }));
      })
      .catch(error => {
        console.log('[handleGetRegionsAvailability] error:', error);
        return [];
      });
  };

  return {
    countries,
    handleFindCountriesByParams,
    handleLoadCountries,
    handleGetRegionsAvailability,
  };
};

export default useGetCountries;