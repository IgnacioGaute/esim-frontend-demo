import { Box, Stack } from '@mui/material';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import React from 'react';
import { Text } from '~/components/mui';
import { useTranslateSite } from '~/hooks';
import { Bundle } from '~/types/bundle';
import BundleCard from '../BundleCard';

interface Props {
  bundlesData: {
    duration: any;
    bundles: Bundle[];
  }[];
}

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: any;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Stack
          direction="row"
          flexWrap="wrap"
          gap="15px"
          sx={{ padding: '20px 0px', maxHeight: '200px' }}
        >
          {children}
        </Stack>
      )}
    </div>
  );
}

const BundlesTabs: React.FC<Props> = ({ bundlesData }) => {
  const { translate } = useTranslateSite();
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  React.useEffect(() => {}, [bundlesData]);

  return (
    <Box sx={{ width: '100%', minHeight: '80%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="scrollable prevent tabs example"
          variant="scrollable"
          scrollButtons={true}
        >
          {bundlesData.map((duration, index: number) => {
            return (
              <Tab
                label={`${
                  duration.duration === 'unlimited'
                    ? `${translate('unlimited_data.unlimited')}`
                    : `${duration.duration} ${translate('duration_days.days')}`
                } `}
                key={index}
              />
            );
          })}
        </Tabs>
      </Box>

      <Stack height="90%" maxHeight="90%" overflow="auto">
        {bundlesData.map((duration, index: number) => {
          return (
            <CustomTabPanel value={value} index={index} key={index}>
              {duration.bundles.length >= 1 ? (
                <>
                  {duration.bundles.map((bundle, indexBundle: number) => (
                    <BundleCard bundleData={bundle} key={indexBundle} />
                  ))}
                </>
              ) : (
                <Text fontSize="0.85rem" fontWeight="450">
                  {translate('unlimited_data.not_bundles')}
                </Text>
              )}
            </CustomTabPanel>
          );
        })}
      </Stack>
    </Box>
  );
};

export default BundlesTabs;
