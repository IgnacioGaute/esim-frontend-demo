// hooks/useGetBundles.ts
import React from 'react';
import { airtimeEsimEndpoint } from '~/consts/airtimeEsimEndpoint';
import useResellerStore from '~/stores/resellerStore';
import { Bundle } from '~/types/bundle';
import useAxios from './useAxios';

const useGetBundles = () => {
  const { requests } = useAxios();
  const [loading, setLoading] = React.useState<boolean>(true);
  const [bundles, setBundles] = React.useState<Bundle[]>([]);
  const { isResllerSite, referralCode } = useResellerStore();

  const fetchBundles = async (
    countries?: string | string[],
    region?: string | null,
    group?: string,
  ) => {
    const params = new URLSearchParams();

    if (region && !countries) {
      params.append('continent', region);
    } else if (countries) {
      params.append(
        'countries',
        Array.isArray(countries) ? countries.join(',') : countries,
      );
    }

    params.append('perPage', '7000');

    if (group) {
      params.append('group', group);
    }

    const url = `${airtimeEsimEndpoint}?${params.toString()}`;

    const headers: any = {
      'Content-Type': 'application/json',
    };

    if (isResllerSite && referralCode) {
      headers['x-referrer-code'] = referralCode;
    }

    return await requests({
      method: 'GET',
      url,
      headers,
    })
      .then(res => {
        setBundles(res.data.bundles);
        return res.data.bundles;
      })
      .catch(error => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return {
    loading,
    bundles,
    fetchBundles,
  };
};

export default useGetBundles;