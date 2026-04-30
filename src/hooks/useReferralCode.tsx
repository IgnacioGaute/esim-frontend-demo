'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { referralCodeKeyName } from '~/consts/referralCodeKeyName';

const useReferralCode = () => {
  const searchParams = useSearchParams();
  const referralCode = searchParams.get(referralCodeKeyName);
  const [referralCodeLocal, setReferralCodeLocal] = useState<string | null>(null);

  useEffect(() => {
    if (referralCode) {
      setReferralCodeLocal(referralCode);
      const getItem = window.localStorage.getItem(referralCodeKeyName);

      if (!getItem) window.localStorage.setItem(referralCodeKeyName, referralCodeKeyName);

      if (referralCode !== getItem) window.localStorage.setItem(referralCodeKeyName, referralCode);
    } else {
      const getItem = window.localStorage.getItem(referralCodeKeyName);
      if (getItem) {
        setReferralCodeLocal(getItem);
      }
    }
  }, [referralCode]);

  return {
    referralCode: referralCodeLocal,
  };
};

export default useReferralCode;
