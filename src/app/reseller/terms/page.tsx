/* eslint-disable react/no-unescaped-entities */
'use client';
import { Suspense } from 'react';
import { ResellerTerms } from '~/components/reseller';

const Index: React.FC<any> = () => {
  return (
    <Suspense>
      <ResellerTerms />
    </Suspense>
  );
};
export default Index;
