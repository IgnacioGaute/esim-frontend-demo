'use client';
import React, { Suspense } from 'react';
import { ResellerExpressLogin } from '~/components/reseller';

const Page: React.FC<any> = () => {
  return (
    <Suspense>
      <ResellerExpressLogin />
    </Suspense>
  );
};

export default Page;
