'use client';
import React from 'react';
import useResellerStore from '~/stores/resellerStore';
import { StyledDestinationButton, StyledDestinationButtonLink } from './styles';

interface DestinationButtonProps {
  translate?: any;
}

const DestinationButton: React.FC<DestinationButtonProps> = ({ translate }) => {
  const { resellerInfo } = useResellerStore();
  return (
    <StyledDestinationButtonLink href="/esim">
      <StyledDestinationButton backgroundColor={resellerInfo.palette.primary}>
        {translate ? translate('popular_destinations.see_more_destinations') : 'Ver más destinos'}
      </StyledDestinationButton>
    </StyledDestinationButtonLink>
  );
};

export default DestinationButton;
