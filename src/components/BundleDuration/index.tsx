'use client';
import React from 'react';
import { bundleDurationInDays } from '~/libs/bundleDurationInDays';

interface Props {
  bundleDuration?: number;
  translate?: any;
  texts?: any;
}

const BundleDuration: React.FC<Props> = ({ bundleDuration = 1, translate, texts }) => {
  const durationCalc = bundleDurationInDays(bundleDuration);

  if (durationCalc.isDay)
    return `${bundleDuration} ${
      translate ? translate('duration_days.day') : texts?.duration_days.day
    }`;

  if (durationCalc.isDays)
    return `${bundleDuration} ${
      translate ? translate('duration_days.days') : texts?.duration_days.days
    }`;

  return <></>;
};

export default BundleDuration;
