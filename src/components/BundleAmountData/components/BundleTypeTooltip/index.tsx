'use client';
import React from 'react';
import { Tooltip } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

interface BundleTypeTooltipProps {
  bundleType: string;
  translate?: any;
  children?: React.ReactNode;
}

const BundleTypeTooltip: React.FC<BundleTypeTooltipProps> = ({ bundleType, translate, children }) => {
  const getTooltipContent = () => {
    const typePrefix = bundleType?.toLowerCase();

    if (typePrefix?.includes('esim_ulp')) {
      return translate
        ? translate('bundles_types_description.standard_unlimited_plus')
        : 'These bundles will provide 2GB of unthrottled data every 24 hours, once this is depleted data will be throttled to 2mbps.';
    }

    if (typePrefix?.includes('esim_ule')) {
      return translate
        ? translate('bundles_types_description.standard_unlimited_essential')
        : 'These bundles will provide 1GB of unthrottled data every 24 hours, once this is depleted data will be throttled to 1.25mbps.';
    }

    if (typePrefix?.includes('esim_ul')) {
      return translate
        ? translate('bundles_types_description.standard_unlimited_lite')
        : 'These bundles will provide 1GB of unthrottled data every 24 hours, once this is depleted data will be throttled to 512kbps.';
    }

    return '';
  };

  const tooltipContent = getTooltipContent();

  if (!tooltipContent) {
    return <>{children}</>;
  }

  return (
    <Tooltip title={tooltipContent} placement="top" arrow>
      <span style={{ display: 'inline-flex', alignItems: 'center', cursor: 'help' }}>
        {children}
        <InfoOutlinedIcon
          sx={{
            fontSize: '1rem',
            marginLeft: '4px',
            color: 'text.secondary'
          }}
        />
      </span>
    </Tooltip>
  );
};

export default BundleTypeTooltip;