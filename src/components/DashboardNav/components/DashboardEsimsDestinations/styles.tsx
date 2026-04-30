// src/components/styledComponents.ts

import styled from '@emotion/styled';
import { Box } from '~/components/mui';
import { keyframes } from '@emotion/react';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const StyledImprovementContainer = styled(({ ...otherProps }) => <Box {...otherProps} />)`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  width: 400px;
  height: 700px;
  padding: 28px;
  font-family: 'Montserrat', sans-serif;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const StyledHeaderSection = styled.div`
  width: 100%;
  margin-bottom: 0.5rem;
  z-index: 1;
`;

export const StyledHeaderTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;

  span {
    font-size: 1.3rem;
  }
`;

export const StyledHeaderSubtitle = styled.p`
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0;
  font-weight: 400;
`;

export const StyledCountryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  width: 100%;
  flex: 1;
  align-content: start;
`;

export const StyledCardContent = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
`;

export const StyledFlagWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100px;
  overflow: hidden;
  background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StyledImprovementFlag = styled(({ ...otherProps }) => <img {...otherProps} />)`
  width: auto;
  height: 60px;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  transition: transform 0.3s ease;
`;

export const StyledCardHoverOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(147, 51, 234, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

export const StyledImprovementCountryCard = styled(({ ...otherProps }) => <a {...otherProps} />)`
  display: block;
  text-decoration: none;
  color: inherit;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  animation: ${fadeInUp} 0.5s ease-out both;
  position: relative;

  &:hover {
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  &:hover .hover-overlay {
    opacity: 1;
  }

  &:hover .flag-image {
    transform: scale(1.1);
  }

  &:active {
    transform: translateY(-2px) scale(1.01);
  }
`;

export const StyledExploreText = styled.span`
  color: white;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
`;

export const StyledCountryInfo = styled.div`
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex: 1;
`;

export const StyledImprovementCountryName = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0;
  text-align: left;
`;

export const StyledPriceTag = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.5rem 0;
  border-top: 1px solid #f0f0f0;
`;

export const StyledPriceLabel = styled.span`
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
`;

export const StyledPriceValue = styled.div`
  font-size: 1.25rem;
  font-weight: 700;
  color: #3b82f6;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;

  span {
    font-size: 0.75rem;
    font-weight: 500;
    color: #6b7280;
  }
`;

export const StyledImprovementPrice = styled(({ ...otherProps }) => <p {...otherProps} />)`
  font-size: 1rem;
  color: #555;
`;

export const StyledImprovementPopularHeading = styled(({ ...otherProps }) => (
  <h2 {...otherProps} />
))`
  text-align: left;
  font-size: 15px;
  width: 100%;
  margin-bottom: 10px;
`;
