'use client';
import React from 'react';
import { StyledInfoBox, StyledLabel, StyledValue } from './styles';

interface Props {
  field: string;
  value: string;
}

const DashboardInfoField: React.FC<Props> = ({ field, value }) => {
  return (
    <StyledInfoBox>
      <StyledLabel>{field}:</StyledLabel>
      <StyledValue>{value}</StyledValue>
    </StyledInfoBox>
  );
};

export default DashboardInfoField;
