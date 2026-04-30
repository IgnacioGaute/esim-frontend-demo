'use client';

import React from 'react';
import { useTranslateSite } from '~/hooks';
import CountryPlanDetail from '../CountryPlanDetail';
import Layout from '../Layout';

const PlanDetail: React.FC = () => {
  const { translate, lang } = useTranslateSite();

  const texts = {
    deviceCompatibility: translate('compatible_devices.button_title'),
    startingFrom: translate('plan_detail.starting_from'),
    breadcrumb: [
      {
        label: translate('navpage.home'),
        url: '/',
      },
      {
        label: translate('navpage.destinations'),
        url: '/esim',
      },
    ],
  };

  return (
    <Layout>
      <CountryPlanDetail texts={texts} translate={translate} lang={lang} />
    </Layout>
  );
};

export default PlanDetail;
