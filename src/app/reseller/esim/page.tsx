'use client';
import React, { Suspense } from 'react';
import { ResellerEsim } from '~/components/reseller';

const Page: React.FC<any> = () => {
  return (
    <Suspense>
      <ResellerEsim />
    </Suspense>
  );
};

export default Page;
