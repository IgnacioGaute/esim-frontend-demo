'use client';
import React from 'react';
import { useTranslateSite } from '~/hooks';
import {
  StyledContainerSectionButton,
  StyledContainerSectionContainer,
  StyledContainerSectionLink,
  StyledContainerSectionText,
  StyledContainerSectionThree,
  StyledContainerSectionThreeImage,
  StyledContainerSectionTitle,
} from './styles';

const EsimSectionTrhee: React.FC = () => {
  const { translate } = useTranslateSite('esimSectionHome');

  return (
    <StyledContainerSectionThree>
      <StyledContainerSectionThreeImage
        src="images/esim_section_images/img-viajeros.webp"
        alt="viajeros"
      />
      <StyledContainerSectionText>
        <StyledContainerSectionTitle>
          {translate('sectionHome2.title')}{' '}
          <span style={{ color: '#D70E3B' }}>{translate('sectionHome2.content2')}</span>
        </StyledContainerSectionTitle>
        <StyledContainerSectionContainer>
          {translate('sectionHome2.content')}
        </StyledContainerSectionContainer>
        <StyledContainerSectionLink href="/esim">
          <StyledContainerSectionButton>
            {translate('sectionHome2.button')}
          </StyledContainerSectionButton>
        </StyledContainerSectionLink>
      </StyledContainerSectionText>
    </StyledContainerSectionThree>
  );
};

export default EsimSectionTrhee;
