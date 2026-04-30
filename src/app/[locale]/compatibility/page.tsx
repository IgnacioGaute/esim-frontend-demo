'use client';
import React, { Suspense } from 'react';
import { Layout } from '~/components';
import CompatibilityPage from '~/components/Compatibility';
import { useTranslateSite } from '~/hooks';

const Page: React.FC<any> = ({ params: { locale } }) => {
  const { translate } = useTranslateSite('terms_and_conditions');

  return (
    <Layout>
      <Suspense>
        <CompatibilityPage />
      </Suspense>
    </Layout>
  );
};

export default Page;
