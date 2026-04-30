'use client';
import { Suspense } from 'react';
import { ResellerPrivacy } from '~/components/reseller';

const Page: React.FC<any> = () => {
  return (
    <Suspense>
      <ResellerPrivacy />;
    </Suspense>
  );
};

export default Page;
