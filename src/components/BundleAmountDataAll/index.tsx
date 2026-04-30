/* eslint-disable @next/next/no-img-element */
'use client';
import React from 'react';
import { bundleAmount } from '~/libs/bundleAmount';
import { Bundle } from '~/types/bundle';
import { Box, Text } from '../mui';
import BundleTypeTooltip from './components/BundleTypeTooltip';

interface Props {
  bundle: Bundle | null;
  roaming?: any[];
  translate?: any;
  texts?: any;
  bundleType?: string;
}

const BundleAmountData: React.FC<Props> = ({ bundle, roaming, translate, texts, bundleType }) => {
  if (!bundle) return null;

  const bundleAmountCalc = bundleAmount(bundle);

  console.log('BUNDLTYPE', bundleType);
  console.log('BUNDLE', bundle);

  return (
    <Box>
      <Text fontSize="0.8rem" fontWeight="450">
        {bundleAmountCalc?.unlimited
          ? `${
              bundle.description.includes('Unlimited Plus')
                ? `${
                    translate
                      ? translate('unlimited_data.unlimited_plus')
                      : texts?.bundles.unlimited_plus
                  }`
                : `${translate ? translate('unlimited_data.unlimited') : texts?.bundles.unlimited}`
            } `
          : `${bundleAmountCalc?.dataAmount} ${
              translate ? translate('unlimited_data.data_plans') : texts?.bundles.data_plans
            }`}
      </Text>
      {roaming && (
        <>
          <Text fontSize="0.8rem" fontWeight="450">
            {roaming.length >= 1
              ? `${translate ? translate('roaming.roaming_in') : texts?.roaming.roaming_in} ${
                  roaming.length
                } ${translate ? translate('roaming.roaming_out') : texts?.roaming.roaming_out}`
              : `${translate ? translate('roaming.roaming_text') : texts?.roaming.roaming_text}`}
            <img
              src="/images/logue_¡.png"
              alt="Roaming"
              style={{ width: '18%', margin: '-10px -6px' }}
            />
          </Text>
        </>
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
