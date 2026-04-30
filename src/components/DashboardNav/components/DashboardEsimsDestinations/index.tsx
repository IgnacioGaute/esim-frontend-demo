'use client';
import React from 'react';
import { useTranslateSite } from '~/hooks';
import {
  StyledCardContent,
  StyledCardHoverOverlay,
  StyledCountryGrid,
  StyledCountryInfo,
  StyledExploreText,
  StyledFlagWrapper,
  StyledHeaderSection,
  StyledHeaderSubtitle,
  StyledHeaderTitle,
  StyledImprovementContainer,
  StyledImprovementCountryCard,
  StyledImprovementCountryName,
  StyledImprovementFlag,
  StyledPriceLabel,
  StyledPriceTag,
  StyledPriceValue,
} from './styles';

interface Country {
  iso: string;
  name: string;
  flag: string;
  price: number;
}

const countries: Country[] = [
  { iso: 'US', name: 'country_list.US', flag: '/images/dest/us.png', price: 2.63 },
  { iso: 'GB', name: 'country_list.GB', flag: '/images/dest/gb.png', price: 2.31 },
  { iso: 'MX', name: 'country_list.MX', flag: '/images/dest/mx.png', price: 5.68 },
  { iso: 'CL', name: 'country_list.CL', flag: '/images/dest/cl.png', price: 5.68 },
];

const DashboardEsimsDestinations: React.FC = () => {
  const { translate } = useTranslateSite('popular_destinations');
  return (
    <StyledImprovementContainer>
      <StyledHeaderSection>
        <StyledHeaderTitle>{translate('heading')}</StyledHeaderTitle>
        <StyledHeaderSubtitle>
          {translate('subtitle') || 'Connect instantly worldwide'}
        </StyledHeaderSubtitle>
      </StyledHeaderSection>

      <StyledCountryGrid>
        {countries.map((country, index) => (
          <StyledImprovementCountryCard
            key={country.iso}
            href={`/plan/${country.iso}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <StyledCardContent>
              <StyledFlagWrapper>
                <StyledImprovementFlag
                  className="flag-image"
                  src={country.flag}
                  alt={`${translate(country.name)} flag`}
                />
                <StyledCardHoverOverlay className="hover-overlay">
                  <StyledExploreText>{translate('explore') || 'Explore →'}</StyledExploreText>
                </StyledCardHoverOverlay>
              </StyledFlagWrapper>

              <StyledCountryInfo>
                <StyledImprovementCountryName>
                  {translate(country.name)}
                </StyledImprovementCountryName>

                <StyledPriceTag>
                  <StyledPriceLabel>{translate('from')}</StyledPriceLabel>
                  <StyledPriceValue>
                    ${country.price.toFixed(2)}
                    <span>USD</span>
                  </StyledPriceValue>
                </StyledPriceTag>
              </StyledCountryInfo>
            </StyledCardContent>
          </StyledImprovementCountryCard>
        ))}
      </StyledCountryGrid>
    </StyledImprovementContainer>
  );
};

export default DashboardEsimsDestinations;
