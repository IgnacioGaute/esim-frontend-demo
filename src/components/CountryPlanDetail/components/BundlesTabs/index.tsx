import { Box, FormControl, InputLabel, MenuItem, Select, Stack, Typography } from '@mui/material';
import LinkMUI from '@mui/material/Link';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import React, { useMemo } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Grid, Navigation, Pagination } from 'swiper/modules';

import { Text } from '~/components/mui';
import { useResellerSite } from '~/hooks';
import { Bundle } from '~/types/bundle';
import BundleCard from '../BundleCard';
import { BundleCardModal } from '../BundleCard/components';
import BundleCardAll from '../BundleCardAll';

interface Props {
  bundlesData: {
    duration: any;
    bundles: Bundle[];
  }[];
  translate: any;
  texts: any;
  initialSelectedBundleName?: string | null;
  selectedTabIndex?: number;
  onChangeTabIndex?: (index: number) => void;
  onChangeInitialSelectedBundleName?: (value: string | null) => void;
  isRegional?: boolean;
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
          sx={{ padding: { xs: '20px 15px', md: '20px 0px' } }}
        >
          {children}
        </Stack>
      )}
    </div>
  );
}

const BundlesTabs: React.FC<Props> = ({
  bundlesData,
  translate,
  texts,
  initialSelectedBundleName,
  selectedTabIndex,
  onChangeInitialSelectedBundleName,
  onChangeTabIndex,
  isRegional = false,
}) => {
  const [value, setValue] = React.useState(selectedTabIndex ?? 0);
  const [sortBy, setSortBy] = React.useState<'none' | 'days' | 'price'>('days');
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('asc');
  const toggleSortDir = () => setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
  const { resellerInfo, isResllerSite } = useResellerSite();
  const params = useParams();
  const searchParams = useSearchParams();
  const queryPlans = searchParams.get('plans');
  const queryRegion = searchParams.get('region');
  const locale = params.locale;
  const iso = params.iso;

  const [propModalDetailBundle, setPropModalDetailBundle] = React.useState<any>(null);

  const { duration_days, bundles } = texts;

  const filteredData = useMemo(() => {
    if (queryPlans) {
      if (queryPlans === 'roamings') {
        return bundlesData.map(item => {
          return {
            ...item,
            bundles: item.bundles.filter(item => item.roamingEnabled.length > 0),
          };
        });
      }
    }

    return bundlesData;
  }, [queryPlans, bundlesData]);

  const sortedData = useMemo(() => {
    const cmp = (a: number, b: number) => (a === b ? 0 : a < b ? -1 : 1);

    const compare = (a: any, b: any) => {
      // Datos controlados: ordenar por GB
      if (!a.unlimited && !b.unlimited) {
        const dataBase = cmp(Number(a.dataAmount), Number(b.dataAmount));
        if (dataBase !== 0) {
          return sortDir === 'asc' ? dataBase : -dataBase;
        }

        // si tienen los mismos GB, ordenar por duración
        const durationBase = cmp(Number(a.duration), Number(b.duration));
        if (durationBase !== 0) {
          return sortDir === 'asc' ? durationBase : -durationBase;
        }

        // y después por precio
        const priceBase = cmp(Number(a.price), Number(b.price));
        return sortDir === 'asc' ? priceBase : -priceBase;
      }

      // Unlimited: ordenar por duración o precio
      const keyA = sortBy === 'price' ? Number(a.price) : Number(a.duration);
      const keyB = sortBy === 'price' ? Number(b.price) : Number(b.duration);

      const base = cmp(keyA, keyB);
      return sortDir === 'asc' ? base : -base;
    };

    return filteredData.map(section => ({
      ...section,
      bundles: [...section.bundles].sort(compare),
    }));
  }, [filteredData, sortBy, sortDir]);

  const withLocale = (href: string, search?: string) => {
    let normalice = search ? `${iso}?plans=${search}` : iso;
    if (queryRegion) {
      normalice = `${normalice}${!search ? '?region=true' : '&region=true'}`;
    }

    return `/${locale}/${href}/${normalice}`;
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    console.log({ changeTabValue: newValue });
    if (onChangeTabIndex) {
      onChangeTabIndex(newValue);
    }

    setValue(newValue);
  };

  const [wnMobile, setWnMobile] = React.useState<number>(-1);

  React.useEffect(() => {
    // Función para actualizar el ancho
    const updateWidth = () => {
      setWnMobile(window.innerWidth);
      console.log({ windowWidth: window.innerWidth });
    };

    // Actualizar inmediatamente
    updateWidth();

    // Escuchar cambios de tamaño
    window.addEventListener('resize', updateWidth);

    // Cleanup
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  React.useEffect(() => {
  if (typeof selectedTabIndex === 'number') {
    setValue(selectedTabIndex);
  }
}, [selectedTabIndex]);

  // Auto-select the tab containing the initial bundle
React.useEffect(() => {
  if (initialSelectedBundleName && bundlesData.length > 0) {
    const tabIndex = bundlesData.findIndex(duration =>
      duration.bundles.some(bundle => bundle.name === initialSelectedBundleName)
    );

    if (tabIndex !== -1) {
      setValue(tabIndex);
      if (onChangeTabIndex) onChangeTabIndex(tabIndex);
    }
  }
}, [initialSelectedBundleName, bundlesData, onChangeTabIndex]);

  console.log({ initialSelectedBundleName });

  return (
    <>
      <Box sx={{ width: '100%', minHeight: '80%', overflow: 'hidden' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="scrollable prevent tabs example"
            variant="scrollable"
            scrollButtons={true}
            TabIndicatorProps={{
              sx: {
                backgroundColor: isResllerSite ? resellerInfo?.palette?.primary : '',
              },
            }}
            sx={{
              '& .MuiTab-root': {
                color: isResllerSite ? resellerInfo?.palette?.secondary : '',
                '&.Mui-selected': {
                  color: isResllerSite ? resellerInfo?.palette?.primary : '',
                },
              },
            }}
          >
            {bundlesData.map((duration, index: number) => {
              return (
                <Tab
                  label={`${
                    duration.duration === 'unlimited'
                      ? `${
                          translate ? translate('unlimited_data.unlimited_tab') : bundles.unlimited
                        }`
                      : duration.duration === 'limited'
                      ? `${translate ? translate('unlimited_data.limited') : duration_days.days}`
                      : duration.duration === 'long_duration'
                      ? `${translate ? translate('unlimited_data.long_duration') : 'Long Duration'}`
                      : translate('unlimited_data.all_plan')
                  } `}
                  key={index}
                />
              );
            })}
          </Tabs>
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            gap: 1,
            pt: 3,
            pb: 2,
            pl: 2,
          }}
        >
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <Select
              labelId="sort-by-label"
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              placeholder={translate ? translate('unlimited_data.sort_by') : 'Ordenar por'}
            >
              <MenuItem value="days">
                {translate ? translate('unlimited_data.sort_days') : 'Días'}
              </MenuItem>
              <MenuItem value="price">
                {translate ? translate('unlimited_data.sort_price') : 'Precio'}
              </MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 80 }}>
            <InputLabel id="sort-by-id"></InputLabel>
            <Select labelId="sort-by-id" value={sortDir} onChange={toggleSortDir}>
              <MenuItem value="asc">{translate ? translate('unlimited_data.asc') : 'Asc'}</MenuItem>
              <MenuItem value="desc">
                {translate ? translate('unlimited_data.desc') : 'Desc'}
              </MenuItem>
            </Select>
          </FormControl>
        </Box>

        <Stack
          height="100%"
          py={0}
          maxHeight="100%"
          sx={{
            height: { lg: '90%' },
            maxHeight: { lg: '90%' },
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {sortedData.map((duration, index: number) => {
            return (
              <CustomTabPanel value={value} index={index} key={index}>
                {duration.bundles.length >= 1 ? (
                  <>
                  {duration.duration !== 'all' ? (
                    <Swiper
                      key={`${duration.duration}-${value}-${sortBy}-${sortDir}-${duration.bundles.length}`}
                      initialSlide={0}
                      navigation={true}
                      slidesPerView={
                        wnMobile > 1440 ? 4 :
                        wnMobile > 1200 ? 3 :
                        wnMobile > 768 ? 2 :
                        1
                      }
                      grid={{
                        rows: 1,
                      }}
                      spaceBetween={30}
                      pagination={{
                        clickable: true,
                      }}
                      modules={[Grid, Navigation, Pagination]}
                      className="mySwiper"
                    >
                      {duration.bundles.map((bundle, indexBundle: number) => (
                        <SwiperSlide
                          key={`${bundle.name}-${bundle.duration}-${bundle.dataAmount}`}
                        >
                          <BundleCard
                            bundleData={bundle}
                            translate={translate}
                            texts={texts}
                            shouldAutoOpen={bundle.name === initialSelectedBundleName}
                            type={duration.duration}
                            isRegional={isRegional}
                            onOpenModalDetail={values => setPropModalDetailBundle(values)}
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  ) : (
                      <Stack
                        direction="row"
                        flexWrap="wrap"
                        gap="15px"
                        sx={{ padding: '0px 0px', maxHeight: '280px', width: '100%' }}
                      >
                        {duration.bundles.map((bundle, indexBundle: number) => (
                          <BundleCardAll
                            key={`${bundle.name}-${bundle.duration}-${bundle.dataAmount}`}
                            bundleData={bundle}
                            translate={translate}
                            texts={texts}
                            shouldAutoOpen={bundle.name === initialSelectedBundleName}
                            onOpenModalDetail={values => setPropModalDetailBundle(values)}
                            isRegional={isRegional}
                          />
                        ))}
                      </Stack>
                    )}
                  </>
                ) : (
                  <Box
                    sx={{
                      py: 3,
                      px: 2,
                      borderRadius: '10px',
                      bgcolor: '#f8fafc',
                      border: '1px dashed #d1d5db',
                      textAlign: 'center',
                    }}
                  >
                    <Text fontSize="0.875rem" sx={{ color: '#6b7280' }}>
                      {translate ? translate('unlimited_data.not_bundles') : texts?.not_bundles}
                    </Text>
                  </Box>
                )}
              </CustomTabPanel>
            );
          })}
        </Stack>
      </Box>
      <Box
        mt={0}
        display="flex"
        flexDirection="column"
        width="100%"
        gap={1}
        sx={{
          padding: { xs: '0px 15px', md: '0px 0px' },
          pb: 10,
        }}
      >
        <Typography
          component="p"
          fontSize="0.875rem"
          lineHeight="1.25"
          fontFamily='"Roboto", "Helvetica", "Arial", sans-serif'
          fontWeight="500"
          letterSpacing="0.02857em"
          color="#000000de"
        >
          {translate('unlimited_data.regional_plans_available')}
<Link href={`/${locale}/esim?tab=regional`} passHref legacyBehavior>
  <LinkMUI ml={1}>{translate('unlimited_data.here')}</LinkMUI>
</Link>

        </Typography>
        <Typography
          component="p"
          fontSize="0.875rem"
          lineHeight="1.25"
          fontFamily='"Roboto", "Helvetica", "Arial", sans-serif'
          fontWeight="500"
          letterSpacing="0.02857em"
          color="#000000de"
        >
          {translate('unlimited_data.multinational_plans_available')}
          <Link href={withLocale('plan', 'roamings')} passHref legacyBehavior>
            <LinkMUI ml={1}>{translate('unlimited_data.here')}</LinkMUI>
          </Link>
        </Typography>
        <Typography
          component="p"
          fontSize="0.875rem"
          lineHeight="1.25"
          fontFamily='"Roboto", "Helvetica", "Arial", sans-serif'
          fontWeight="500"
          letterSpacing="0.02857em"
          color="#000000de"
        >
          {translate('unlimited_data.available_plans_country')}
          <Link href={`/${locale}/esim`} passHref legacyBehavior>
            <LinkMUI ml={1}>{translate('unlimited_data.here')}</LinkMUI>
          </Link>
        </Typography>
      </Box>
      {propModalDetailBundle && (
        <BundleCardModal
          openModal={propModalDetailBundle !== null}
          handleClose={() => {
            setPropModalDetailBundle(null);
            if (onChangeInitialSelectedBundleName) onChangeInitialSelectedBundleName(null);
            // Remove bundle parameter when closing
            const newSearchParams = new URLSearchParams(window.location.search);
            newSearchParams.delete('bundle');
            const newUrl = newSearchParams.toString()
              ? `${window.location.pathname}?${newSearchParams.toString()}`
              : window.location.pathname;
            window.history.pushState({}, '', newUrl);
          }}
          bundle={propModalDetailBundle?.bundleData}
          translate={translate}
          texts={propModalDetailBundle?.texts?.bundle_details}
          isRegional={isRegional}
        />
      )}
    </>
  );
};

export default BundlesTabs;
