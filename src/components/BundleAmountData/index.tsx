/* eslint-disable @next/next/no-img-element */
'use client';
import React from 'react';
import { bundleAmount } from '~/libs/bundleAmount';
import { Bundle } from '~/types/bundle';
import BundleDuration from '../BundleDuration';
import { Box, Text } from '../mui';
import BundleTypeTooltip from './components/BundleTypeTooltip';

interface Props {
  bundle: Bundle | null;
  roaming?: any[];
  translate?: any;
  texts?: any;
  bundleType?: string;
  showTextMain?: boolean;
}

const BundleAmountData: React.FC<Props> = ({
  bundle,
  roaming,
  translate,
  texts,
  bundleType,
  showTextMain = true,
}) => {
  if (!bundle) return null;

  const bundleAmountCalc = bundleAmount(bundle);

  console.log('BUNDLTYPE', bundleType);
  console.log('BUNDLE', bundle);

  return (
    <Box>
      {showTextMain && (
        <Text fontSize="0.8rem" fontWeight="450" textAlign="center" pr={1}>
          {bundleAmountCalc?.unlimited
            ? `${
                bundle.description.includes('Unlimited Plus')
                  ? `${
                      translate
                        ? translate('unlimited_data.unlimited_plus')
                        : texts?.bundles.unlimited_plus
                    },`
                  : `${
                      translate ? translate('unlimited_data.unlimited') : texts?.bundles.unlimited
                    },`
              } `
            : `${bundleAmountCalc?.dataAmount} ${
                translate ? translate('unlimited_data.data_plans') : texts?.bundles.data_plans
              },`}
          {` `}
          {translate('bundle_details.validity.field')} {translate('bundle_details.for')}{' '}
          <BundleDuration bundleDuration={bundle.duration} translate={translate} />
          {roaming && (
            <>
              {' '}
              {roaming.length >= 1
                ? `${translate ? translate('roaming.roaming_in') : texts?.roaming.roaming_in} ${
                    roaming.length
                  } ${translate ? translate('roaming.roaming_out') : texts?.roaming.roaming_out}`
                : `${translate ? translate('roaming.roaming_text') : texts?.roaming.roaming_text}`}
            </>
          )}
        </Text>
      )}

      {bundleType && (
        <Box direction="row">
          <Text fontSize="0.8rem" fontWeight="450">
            Plan {bundleType}
          </Text>
          <BundleTypeTooltip bundleType={bundle.name} translate={translate} />
        </Box>
      )}
    </Box>
  );
};

export default BundleAmountData;
