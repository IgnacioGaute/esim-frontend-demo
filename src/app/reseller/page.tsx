'use client';
import React, { Suspense } from 'react';
import { ResellerHome } from '~/components/reseller';

const Page: React.FC<any> = () => {
  return (
    <Suspense>
      <ResellerHome />
    </Suspense>
  );
};

export default Page;
