'use client';
import React, { Suspense } from 'react';
import { ExpressLoginCheckout } from '~/components';

const Page: React.FC<any> = ({ params: { locale } }) => {
  return (
    <Suspense>
      <ExpressLoginCheckout />;
    </Suspense>
  );
};

export default Page;
