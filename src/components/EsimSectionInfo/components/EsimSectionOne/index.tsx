'use client';
import React from 'react';
import {
  StyledContainerEsim,
  StyledContainerEsimSection,
  StyledContainerEsimSection2,
  StyledImage,
  StyledHeading,
  StyledParagraph,
} from './styles';
import { useTranslateSite } from '~/hooks';

const EsimSectionOne: React.FC = () => {
  const { translate } = useTranslateSite('esimSectionHome');
  return (
    <StyledContainerEsim>
      <StyledHeading>{translate('titleHead')}</StyledHeading>
      <StyledContainerEsimSection>
        <StyledContainerEsimSection2>
          <StyledImage src="/images/esim_section_images/heart.svg" alt="" width="100px" />
          <StyledHeading>{translate('title2')}</StyledHeading>
          <StyledParagraph>{translate('title3')}</StyledParagraph>
        </StyledContainerEsimSection2>
        <StyledImage
          src="/images/esim_section_images/cobertura-mundial.webp"
          alt="administracion"
        />
      </StyledContainerEsimSection>
      <StyledContainerEsimSection>
        <StyledImage
          src="/images/esim_section_images/activacion-administracion-sencillas.webp"
          alt="administracion"
        />
        <StyledContainerEsimSection2>
          <StyledImage src="/images/esim_section_images/inline-circle.svg" alt="" width="100px" />
          <StyledHeading>{translate('title4')}</StyledHeading>
          <StyledParagraph>{translate('title5')}</StyledParagraph>
        </StyledContainerEsimSection2>
      </StyledContainerEsimSection>
      <StyledContainerEsimSection>
        <StyledContainerEsimSection2>
          <StyledImage src="/images/esim_section_images/circle-complete.svg" alt="" width="100px" />
          <StyledHeading>{translate('title6')}</StyledHeading>
          <StyledParagraph>{translate('title7')}</StyledParagraph>
        </StyledContainerEsimSection2>
        <StyledImage
          src="/images/esim_section_images/planes-datos-rentables.webp"
          alt="administracion"
        />
      </StyledContainerEsimSection>
    </StyledContainerEsim>
  );
};

export default EsimSectionOne;
