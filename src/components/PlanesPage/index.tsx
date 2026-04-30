'use client';

import React from 'react';
import { useTranslateSite } from '~/hooks';
import { CountriesCatalogue } from '..';
import Layout from '../Layout';

const PlanesPage: React.FC = () => {
  const { translate, lang } = useTranslateSite();

  return (
    <Layout>
      <CountriesCatalogue translate={translate} lang={lang} />
    </Layout>
  );
};

export default PlanesPage;
