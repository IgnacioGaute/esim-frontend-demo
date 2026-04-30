'use client';
import React, { Suspense } from 'react';
import PlanesPage from '~/components/PlanesPage';

const Page: React.FC<any> = ({ params: { locale } }) => {
  return (
    <Suspense>
      <PlanesPage />;
    </Suspense>
  );
};

export default Page;
