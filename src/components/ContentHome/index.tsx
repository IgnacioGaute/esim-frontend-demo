'use client';
import { useLocale } from 'next-intl';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

import AppDownloadButton from '../AppDownloadButton';
import Layout from '../Layout';
import Text from '../mui/Text';
import PopularDestinations from '../PopularDestinations';
import SearchBundlesInput from '../SearchBundlesInput';
import {
  StyledCarouselMobileContainer,
  StyledContainer,
  StyledContentContainer,
  StyledHeadingContentContainer,
  StyledHomeHeading,
  StyledHomeHeading2,
  StyledMainContentContainer,
} from './styles';

import { useMediaQuery, useTranslateSite } from '~/hooks';
import EsimSectionInfo from '../EsimSectionInfo';
import HomeSlider from '../HomeSlider';
import WhatsAppButton from '../WhatsAppButton';

const ContentHome: React.FC = () => {
  const { translate, lang } = useTranslateSite();
  const locale = useLocale();
  const matches = useMediaQuery('(max-width: 768px)');
  const [input, setInput] = useState<any>(null);

  const withLocale = (href: string) => {
    const normalized = href.startsWith('/') ? href : `/${href}`;
    if (normalized === '/' || normalized === '') return `/${locale}`;
    const first = normalized.split('/')[1];
    if (first === locale) return normalized;
    return `/${locale}${normalized}`;
  };

  useEffect(() => {
    const getInputElement: any = window.document.getElementById('asynchronous-autcomplete');
    setInput(getInputElement);
  }, []);

  return (
    <Layout>
      <StyledContainer>
        <StyledMainContentContainer>
          <StyledHeadingContentContainer>
            <StyledHomeHeading2>
              {translate('content_home.welcome_message_part1')}{' '}
              <span style={{ color: '#D70E3B' }}>
                {translate('content_home.welcome_message_part2')}
              </span>{' '}
            </StyledHomeHeading2>

            <Text>
              {translate('content_home.description')}{' '}
              <b style={{ color: '#000' }}>Airtime Connect eSIMs</b>{' '}
              {translate('content_home.description_part2')}
            </Text>

            <Link href={withLocale('/esim')} passHref legacyBehavior>
              <StyledHomeHeading as="a">
                {translate('content_home.esim_international')}
              </StyledHomeHeading>
            </Link>

            <StyledCarouselMobileContainer>
              <HomeSlider />
            </StyledCarouselMobileContainer>

            <SearchBundlesInput lang={lang} translate={translate} />
            <AppDownloadButton />
          </StyledHeadingContentContainer>

          {!matches && <HomeSlider />}
        </StyledMainContentContainer>
      </StyledContainer>

      <StyledContentContainer>
        <PopularDestinations translate={translate} lang={lang} />
        <EsimSectionInfo />
      </StyledContentContainer>

      <WhatsAppButton />
    </Layout>
  );
};

export default ContentHome;
