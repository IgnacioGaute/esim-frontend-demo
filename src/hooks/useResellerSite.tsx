'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import useResellerStore from '~/stores/resellerStore';
import useReferralCode from './useReferralCode';

const useResellerSite = () => {
  const {
    isResllerSite,
    dispatchIsResellerSite,
    resellerInfo,
    dispatchResellerInfo,
    isLoading,
    dispatchIsLoading,
    dispatchReferralCode,
  } = useResellerStore();
  const { referralCode } = useReferralCode();

  const pathname = usePathname();

  useEffect(() => {
    if (pathname.includes('/reseller')) dispatchIsResellerSite(true);
  }, [pathname]);

  useEffect(() => {
    if (referralCode) dispatchReferralCode(referralCode);
  }, [referralCode]);

  return {
    isResllerSite,
    dispatchIsResellerSite,
    resellerInfo,
    dispatchResellerInfo,
    isLoading,
    dispatchIsLoading,
  };
};

export default useResellerSite;
