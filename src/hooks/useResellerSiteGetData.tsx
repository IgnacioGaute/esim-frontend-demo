'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { baseUrlEndpoint } from '~/consts/baseUrlendpoint';
import useResellerStore from '~/stores/resellerStore';
import useAxios from './useAxios';
import useReferralCode from './useReferralCode';

const useResellerSiteGetData = () => {
  const { dispatchResellerInfo, dispatchIsLoading, resellerInfo, isLoading } = useResellerStore();
  const { referralCode } = useReferralCode();
  const { requests } = useAxios();
  const router = useRouter();

  useEffect(() => {
    if (referralCode && isLoading) {
      requests({
        method: 'POST',
        url: `${baseUrlEndpoint}resellers/whitelabel/reseller/whitelabel-referral-code`,
        data: {
          referral_code: referralCode,
        },
      })
        .then(res => {
          dispatchResellerInfo({
            ...resellerInfo,
            ...res.data,
            palette: {
              primary: res.data.company?.primary_color,
              secondary: res.data.company?.secondary_color,
            },
            home: {
              ...res.data.home_heading_section,
              backgroundImage: res.data.home_heading_section?.background_image_url,
              sections: res.data.home_sections,
            },
          });
          dispatchIsLoading(false);
          return res.data;
        })
        .catch(error => {
          router.push('/?referral_code=' + referralCode);
          console.log('error: ', error);
        })
        .finally(() => {
          // dispatchIsLoading(false);
        });
    }
  }, [referralCode]);
};

export default useResellerSiteGetData;
