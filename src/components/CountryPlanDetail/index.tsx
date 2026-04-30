'use client';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import MobileFriendlyIcon from '@mui/icons-material/MobileFriendly';
import { IconButton, Typography } from '@mui/material';
import Tooltip from '@mui/material/Tooltip';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { RefObject, useEffect, useMemo, useState } from 'react';
import { useShoppingCart } from '~/contexts';
import { useCompatibilityModal, useGetCountries, useIntersection } from '~/hooks';
import useGetBundles from '~/hooks/useGetBundles';
import { groupBundlesByDuration } from '~/libs/groupBundlesByDuration';
import { Box, Loader, Text } from '../mui';
import NavPage from '../NavPage';
import PlanActions from '../PlanActions';
import { BundlesTabs, NotFoundBundle } from './components';
import {
  StyledHeaderContainer,
  StyledPlanDetailContainer,
  StyledPlanDetailImg,
  StyledPlanDetailImgFlag,
  StyledPlanDetailP,
  StyledPlanDetailP2,
  StyledPlanDetailP3,
  StyledPlanDetailPContainer,
  StyledPlanDetailSection,
  StyledPlanDetailSection2,
  StyledPlanDetailStack,
} from './styles';

interface PlanDetailProps {
  translate?: any;
  lang?: string;
  texts?: PlanDetailTexts;
  breadcrumbColor?: string;
}

interface PlanDetailTexts {
  deviceCompatibility?: string;
  startingFrom?: string;
  breadcrumb?: {
    label: string;
    url: string;
  }[];
  bundles?: {
    unlimited: string;
    unlimited_plus: string;
    data_plans: string;
    not_bundles: string;
  };
  duration_days?: {
    day: string;
    days: string;
  };
  roaming?: {
    roaming_in: string;
    roaming_out: string;
    roaming_text: string;
  };
  cart?: {
    add_text: string;
  };
  bundle_details?: {
    data: {
      field: string;
      value: string;
    };
    validity: {
      field: string;
      is_day: string;
      is_days: string;
    };
    red: {
      field: string;
    };
    roaming: {
      field: string;
      is_valid: string;
      is_not_valid: string;
    };
    utils: {
      quick_setup: string;
      no_additional_charges: string;
      immediate_delivery: string;
      share_internet: string;
      keep_apps_number: string;
    };
  };
}

const CountryPlanDetail: React.FC<PlanDetailProps> = ({
  translate,
  lang = 'es',
  texts,
  breadcrumbColor,
}) => {
  const dataOptionRegion = [
    {
      country: {
        iso: 'Asia',
        name: 'Asia',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg',
      },
    },
    {
      country: {
        iso: 'Africa',
        name: 'África',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Africa_b26665f721.jpg',
      },
    },
    {
      country: {
        iso: 'Caribbean',
        name: translate('content_home.caribbean'),
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/caribbean_d870510bf6.jpg',
      },
    },
    {
      country: {
        iso: 'Europe',
        name: translate('content_home.europe'),
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'North America',
        name: translate('content_home.north_america'),
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/North_America_d4a5bf38b2.jpg',
      },
    },
    {
      country: {
        iso: 'South America',
        name: translate('content_home.south_america'),
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Latin_America_5756634b60.jpg',
      },
    },
    {
      country: {
        iso: 'Oceania',
        name: 'Oceania',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Oceania_1707ff1a4a.jpg',
      },
    },
    {
      country: {
        iso: 'Europe Lite',
        name: 'Europe Lite',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'Europe Extra',
        name: 'Europe Extra',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'Europe + USA',
        name: 'Europe + USA',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'Europe + USA + Business Hubs',
        name: 'Europe + USA + Business Hubs',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'South East Europe',
        name: 'South East Europe',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Europe_4c735ba2d0.jpg',
      },
    },
    {
      country: {
        iso: 'Middle East',
        name: 'Middle East',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg',
      },
    },
    {
      country: {
        iso: 'Americas + US + CA',
        name: 'Americas + US + CA',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Latin_America_5756634b60.jpg',
      },
    },
    {
      country: {
        iso: 'CENAM',
        name: 'Central America',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl:
          'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/caribbean_d870510bf6.jpg',
      },
    },
    {
      country: {
        iso: 'CIS',
        name: 'CIS',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Asia_8079a173f9.jpg',
      },
    },
    {
      country: {
        iso: 'Global',
        name: 'Global',
        flag: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
      extra: {
        imageUrl: 'https://esimgo-cms-images-prod.s3.eu-west-1.amazonaws.com/Global_487fb9b5d8.jpg',
      },
    },
  ];

  const REAL_CONTINENTS = new Set([
    'Asia', 'Africa', 'Caribbean', 'Europe', 'North America', 'South America', 'Oceania',
  ]);

  const { iso, locale } = useParams();
  const searchParams = useSearchParams();

  const isRegion =
    !!searchParams.get('region') ||
    !!dataOptionRegion.find(item => item.country.iso === decodeURIComponent(iso as string));

  const region = isRegion ? 'true' : null;

  const continent = region
    ? iso.includes('%')
      ? decodeURIComponent(iso as string)
      : (iso as string)
    : undefined;

  const bundleNameFromURL = searchParams.get('bundle');

  const [planDetail, setPlanDetail] = useState<any>(null);
  const [initialSelectedBundleName, setInitialSelectedBundleName] = useState<string | null>(null);
  const [countryLoading, setCountryLoading] = useState(true);
  const [isUnavailable, setIsUnavailable] = useState(false);

  const { loading, bundles, fetchBundles } = useGetBundles();
  const { handlePlanActionsOnView } = useShoppingCart(translate);
  const { handleFindCountriesByParams, handleGetRegionsAvailability } = useGetCountries();
  const { handleCompatibilityModalOpen } = useCompatibilityModal();
  const [indexTab, setIndexTab] = useState(1);

  const [isIntersectingOne, refOne] = useIntersection({
    threshold: [0.25, 0.5],
  });

  useMemo(() => {
    if (isIntersectingOne) {
      return handlePlanActionsOnView(true);
    } else {
      return handlePlanActionsOnView(false);
    }
  }, [isIntersectingOne]);

  useEffect(() => {
    const loadData = async () => {
      setCountryLoading(true);

      const groups = [
        'Standard Fixed',
        'Standard eSIM Bundles',
        'Standard Long Duration',
        'Standard Unlimited Lite',
        'Standard Unlimited Essential',
        'Standard Unlimited Plus',
      ].join(',');
      
      try {
        if (!continent) {
          const countriesResponse = await handleFindCountriesByParams({
            iso: iso as string,
            lenguage: lang.toUpperCase(),
          });

          const currentCountry = Array.isArray(countriesResponse)
            ? countriesResponse[0]
            : null;

          setPlanDetail(currentCountry);

          if (currentCountry?.enabled === false) {
            setIsUnavailable(true);
            setCountryLoading(false);
            return;
          }

          setIsUnavailable(false);
          await fetchBundles(iso, null, groups);
        } else {
          const isRealContinent = REAL_CONTINENTS.has(continent as string);

          // Check region availability
          const regionsAvailability = await handleGetRegionsAvailability();
          const regionAvailability = regionsAvailability.find(r => r.code === continent);

          if (regionAvailability?.enabled === false) {
            const regionEntry = dataOptionRegion.find(r => r.country.iso === continent);
            setPlanDetail({ name: regionEntry?.country.name ?? continent, flag: regionEntry?.country.flag });
            setIsUnavailable(true);
            setCountryLoading(false);
            return;
          }

          setIsUnavailable(false);

          if (isRealContinent) {
            const countriesResponse = await handleFindCountriesByParams({
              continent,
              lenguage: lang.toUpperCase(),
            });
            setPlanDetail(countriesResponse?.[0] || continent);
            await fetchBundles(undefined, continent, groups);
          } else {
            const regionEntry = dataOptionRegion.find(r => r.country.iso === continent);
            setPlanDetail({ name: regionEntry?.country.name ?? continent, flag: regionEntry?.country.flag });

            if (continent === 'Europa' || continent === 'Global' || continent === 'CIS' || continent === 'CENAM' || continent === 'Europe Lite' || continent === 'Europe Extra') {
              // Estas regiones no aceptan continent= en el back, se filtra client-side por nombre
              await fetchBundles(undefined, undefined, groups);
            } else {
              // Resto de regiones virtuales: solo Long Duration sin filtro geográfico
              await fetchBundles(undefined, undefined, 'Standard Long Duration');
            }
          }
        }
      } finally {
        setCountryLoading(false);
      }
    };

    loadData();
  }, [iso, continent, lang]);

  useEffect(() => {
    if (bundleNameFromURL && bundles.length > 0 && !loading) {
      const decodedBundleName = decodeURIComponent(bundleNameFromURL);

      const matchingBundle = bundles.find(
        (bundle: any) =>
          bundle.name === decodedBundleName &&
          bundle.countries.some((country: any) => country.iso === iso)
      );

      if (matchingBundle) {
        setInitialSelectedBundleName(matchingBundle.name);
      }
    }
  }, [bundleNameFromURL, bundles, loading, iso]);

  useEffect(() => {
    if (!bundles.length) return;

    // Para regiones virtuales, filtrar por patrón de nombre antes de agrupar
    const VIRTUAL_PATTERNS: Record<string, string> = {
      'Global': '_RGB_', 'CIS': '_RCI_', 'CENAM': '_RCE_',
      'Europe Lite': '_REUL_', 'Europe Extra': '_REUX_',
    };
    const realContinents = new Set(['Asia','Africa','Caribbean','Europe','North America','South America','Oceania']);
    const isVirtual = !!continent && !realContinents.has(continent as string);

    let bundlesToGroup: any[] = bundles;
    if (isVirtual && continent) {
      const pattern = VIRTUAL_PATTERNS[continent as string];
      if (pattern) {
        bundlesToGroup = bundles.filter((b: any) => (b.name ?? '').toUpperCase().includes(pattern));
      } else if (continent === 'Europa') {
        bundlesToGroup = bundles.filter((b: any) => {
          const n = (b.name ?? '').toUpperCase();
          return n.includes('_REUL_') || n.includes('_REUX_') ||
            b.countries?.some((c: any) => (c.name ?? '').toLowerCase().includes('europe') && !(c.name ?? '').toLowerCase().includes('middle east'));
        });
      }
    }

    const grouped = groupBundlesByDuration(bundlesToGroup);

    const limitedIndex = grouped.findIndex(
      group => group.duration === 'limited' && group.bundles.length > 0
    );
    const unlimitedIndex = grouped.findIndex(
      group => group.duration === 'unlimited' && group.bundles.length > 0
    );
    const longDurationIndex = grouped.findIndex(
      group => group.duration === 'long_duration' && group.bundles.length > 0
    );
    const allIndex = grouped.findIndex(group => group.duration === 'all' && group.bundles.length > 0);

    if (limitedIndex !== -1) {
      setIndexTab(limitedIndex);
    } else if (unlimitedIndex !== -1) {
      setIndexTab(unlimitedIndex);
    } else if (longDurationIndex !== -1) {
      setIndexTab(longDurationIndex);
    } else if (allIndex !== -1) {
      setIndexTab(allIndex);
    }
  }, [bundles, continent]);

  if (!planDetail || countryLoading || (!isUnavailable && loading)) {
    return (
      <Box width="100%" height="100vh">
        <Loader />
      </Box>
    );
  }

  const isVirtualRegion = !!continent && !REAL_CONTINENTS.has(continent);

  if (continent && bundles.length > 0) {
    console.log('[Region debug] continent:', continent, '| isVirtual:', isVirtualRegion, '| total bundles:', bundles.length);
    console.log('[Region debug] first 3 bundle.countries[0]:', bundles.slice(0, 3).map((b: any) => ({
      bundle: b.name,
      country0: b.countries?.[0],
    })));
  }

  const matchesBundleLocation = (bundle: any) =>
    bundle.countries.some((bCountry: any) => {
      if (!continent) return bCountry.iso === iso;
      const name = (bCountry.name ?? '').toLowerCase();
      const isoVal = (bCountry.iso ?? '').toLowerCase();
      const bundleNameUpper = (bundle.name ?? '').toUpperCase();
      if (continent === 'Global') {
        if (bundleNameUpper.includes('_RGB_')) return true;
        return name.includes('global') || isoVal.includes('global');
      }
      if (continent === 'CIS') {
        return bundleNameUpper.includes('_RCI_');
      }
      if (continent === 'CENAM') {
        return bundleNameUpper.includes('_RCE_');
      }
      if (continent === 'Europe Lite') {
        return bundleNameUpper.includes('_REUL_');
      }
      if (continent === 'Europe Extra') {
        return bundleNameUpper.includes('_REUX_');
      }
      if (continent === 'Europa') {
        // Europe Lite (_REUL_), Europe Extra (_REUX_) y Long Duration con 'europe' en country
        if (bundleNameUpper.includes('_REUL_') || bundleNameUpper.includes('_REUX_')) return true;
        return (name.includes('europe') || isoVal.includes('europe')) &&
               !name.includes('middle east');
      }
      return bCountry.iso === continent || bCountry.region === continent || bCountry.name === continent;
    });

  const filteredBundles = isVirtualRegion
    ? bundles.filter((b: any) => matchesBundleLocation(b))
    : bundles;

  const groupBundles = groupBundlesByDuration(filteredBundles);
  const datBundles = groupBundles[indexTab]?.bundles || [];

  const relatedBundles = datBundles
    .filter((bundle: any) => bundle.price !== undefined && bundle.price !== null);

  const allRelatedBundles = filteredBundles
    .filter((bundle: any) => bundle.price !== undefined && bundle.price !== null);

  console.log('[DEBUG region]', {
    continent,
    iso,
    totalBundles: bundles.length,
    allRelatedBundles: allRelatedBundles.length,
    sampleCountries: bundles[0]?.countries?.slice(0, 2),
  });

  const sortBundles = (a: any, b: any) => {
    const aIsLong = a.groups?.includes('Standard Long Duration');
    const bIsLong = b.groups?.includes('Standard Long Duration');

    if (aIsLong && !bIsLong) return 1;
    if (!aIsLong && bIsLong) return -1;

    if (a.duration !== b.duration) return a.duration - b.duration;

    return a.price - b.price;
  };

  relatedBundles.sort(sortBundles);
  allRelatedBundles.sort(sortBundles);

  const lowestPriceBundle = [...allRelatedBundles].sort(
    (a: any, b: any) => Number(a.price) - Number(b.price)
  )[0];

  const heroImage =
    lowestPriceBundle?.imageUrl ||
    dataOptionRegion.find(val => val.country.iso === continent)?.extra?.imageUrl ||
    bundles[0]?.imageUrl ||
    '';

  const navPageName = continent
    ? dataOptionRegion.find(val => val.country.iso === continent)?.country.name
    : planDetail.name;

  const flag = continent
    ? dataOptionRegion.find(val => val.country.iso === continent)?.country.flag
    : planDetail.flag;

  const unavailableMessage = translate
    ? translate('plan_detail.unavailable_message')
    : 'Actualmente este destino no se encuentra disponible.';

  return (
    <>
      <StyledHeaderContainer>
        <NavPage
          countryName={navPageName}
          items={texts?.breadcrumb || []}
          breadcrumbColor={breadcrumbColor}
        />
      </StyledHeaderContainer>

      <div
        style={{
          marginBottom: '20px',
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 1.5,
            borderRadius: 2,
            padding: 2,
            background: '#f9fafb',
            border: '1px solid #eef1f4',
          }}
        >
          <Tooltip title={translate('compatible_devices.text_alert_warning')}>
            <IconButton
              size="small"
              sx={{
                backgroundColor: '#e8f0fe',
                color: '#1a73e8',
                '&:hover': { backgroundColor: '#d2e3fc' },
              }}
            >
              <InfoOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Link href={`/${locale}/compatibility`} passHref legacyBehavior>
            <Tooltip title={translate('compatible_devices.tootip_button_title')}>
              <Typography
                component="a"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  background: '#eaf4ff',
                  color: '#1a73e8',
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    background: '#d7eaff',
                    textDecoration: 'none',
                  },
                }}
              >
                {translate
                  ? translate('compatible_devices.button_title')
                  : texts?.deviceCompatibility}
                <MobileFriendlyIcon fontSize="small" />
              </Typography>
            </Tooltip>
          </Link>
        </Box>
      </div>

      {isUnavailable ? (
        <StyledPlanDetailSection>
          <StyledPlanDetailImg
            src={heroImage || planDetail.flag}
            alt={`Imagen de ${planDetail.name}`}
          />

          <StyledPlanDetailSection2>
            <StyledPlanDetailStack>
              <StyledPlanDetailContainer>
                <StyledPlanDetailImgFlag src={flag} alt={`Bandera de ${navPageName}`} />
                <StyledPlanDetailP>{navPageName}</StyledPlanDetailP>
              </StyledPlanDetailContainer>
            </StyledPlanDetailStack>

            <Box
              sx={{
                mt: 3,
                p: 3,
                borderRadius: '14px',
                border: '1px solid #f3c7c7',
                backgroundColor: '#fff5f5',
              }}
            >
              <Text
                sx={{
                  color: '#C62828',
                  fontWeight: 600,
                  fontSize: '1rem',
                }}
              >
                {unavailableMessage}
              </Text>
            </Box>
          </StyledPlanDetailSection2>
        </StyledPlanDetailSection>
      ) : allRelatedBundles.length > 0 ? (
        <StyledPlanDetailSection>
          <StyledPlanDetailImg
            src={heroImage}
            alt={`Imagen del bundle para ${planDetail.name}`}
          />

          <StyledPlanDetailSection2>
            <StyledPlanDetailStack>
              <StyledPlanDetailContainer>
                <StyledPlanDetailImgFlag src={flag} alt={`Bandera de ${navPageName}`} />
                <StyledPlanDetailP>{navPageName}</StyledPlanDetailP>
              </StyledPlanDetailContainer>

              <StyledPlanDetailPContainer>
                <StyledPlanDetailP2>
                  {translate ? translate('plan_detail.starting_from') : texts?.startingFrom}
                </StyledPlanDetailP2>
                <StyledPlanDetailP3 resellerColor={breadcrumbColor}>
                  ${lowestPriceBundle.price} USD
                </StyledPlanDetailP3>
              </StyledPlanDetailPContainer>
            </StyledPlanDetailStack>

            <div style={{ flex: 1, minHeight: 0 }}>
              <BundlesTabs
                bundlesData={groupBundles}
                selectedTabIndex={indexTab}
                translate={translate}
                texts={{
                  bundles: texts?.bundles,
                  duration_days: texts?.duration_days,
                  roaming: texts?.roaming,
                  bundle_details: texts?.bundle_details,
                }}
                initialSelectedBundleName={initialSelectedBundleName}
                onChangeInitialSelectedBundleName={value => setInitialSelectedBundleName(value)}
                onChangeTabIndex={value => setIndexTab(value)}
                isRegional={region === 'true'}
              />
            </div>

            <div ref={refOne as RefObject<HTMLDivElement>}>
              <PlanActions texts={texts?.cart} translate={translate} />
            </div>
          </StyledPlanDetailSection2>
        </StyledPlanDetailSection>
      ) : (
        <NotFoundBundle countryFlag={planDetail.flag} translate={translate} />
      )}
    </>
  );
};

export default CountryPlanDetail;