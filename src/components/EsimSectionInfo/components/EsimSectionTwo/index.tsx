'use client';
import React from 'react';
import EsimSectionAccordion from '~/components/EsimSectionAccordion';
import { Box } from '~/components/mui';
import { useTranslateSite } from '~/hooks';

interface Props {}

const EsimSectionTwo: React.FC<Props> = () => {
  const { translate } = useTranslateSite('content_home');
  const accordionInfoSection1 = [
    {
      title: translate('accordion_section.connectivity.title'),
      content: translate('accordion_section.connectivity.content'),
    },
    {
      title: translate('accordion_section.plans.title'),
      content: translate('accordion_section.plans.content'),
    },
    {
      title: translate('accordion_section.journey.title'),
      content: translate('accordion_section.journey.content'),
    },
  ];

  const accordionInfoSection2 = [
    {
      title: translate('accordion_section.choose.title'),
      content: translate('accordion_section.choose.content'),
    },
    {
      title: translate('accordion_section.setup.title'),
      content: translate('accordion_section.setup.content'),
    },
    {
      title: translate('accordion_section.support.title'),
      content: translate('accordion_section.support.content'),
    },
  ];

  return (
    <Box gap="30px">
      <EsimSectionAccordion
        title={translate('what_sets_us_apart')}
        image="/images/esim_section_images/joven-e_sim.webp"
        alt="section1"
        accordionInfo={accordionInfoSection1}
      />
      <EsimSectionAccordion
        title={translate('how_to_get_started')}
        image="/images/esim_section_images/img-joven-celular-e-sim.webp"
        alt="section2"
        accordionInfo={accordionInfoSection2}
      />
    </Box>
  );
};

export default EsimSectionTwo;
