'use client';
import { useInfiniteQuery } from '@tanstack/react-query';
import React, { MouseEvent, useEffect, useState } from 'react';
import { useFilteredCountriesWithBundles } from '~/hooks';

import { Box, CircularProgress, Fab } from '@mui/material';
import { GoToTop } from '..';
import { Loader } from '../mui';
import { NavStyledLi, NavStyledUl, StyledNavLink } from '../NavBar/styles';
import { StyledResultInputTitleContainer } from '../PlanesPage/styles';
import SearchBundlesInput from '../SearchBundlesInput';
import CountriesGrid from './components/CountriesGrid';
import RegionalsGrid from './components/RegionalsGrid';

// ✅ NEW: leer query param
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

interface CountriesCatalogueProps {
  translate?: any;
  lang?: string;
}

const getCountriesLength = (allPages: any) => {
  return allPages.reduce((acc: any, page: any) => {
    return acc + page.data.countries.length;
  }, 0);
};

const CountriesCatalogue: React.FC<CountriesCatalogueProps> = ({ translate, lang = 'es' }) => {
  const { searchQuery, loading, getCountries, countries } = useFilteredCountriesWithBundles({
    lang,
  });

  // ✅ NEW
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState<'international' | 'regional'>('international');

  // ✅ NEW: si entran por /es/esim?tab=regional => abrir regional
  useEffect(() => {
    const tab = (searchParams.get('tab') || '').toLowerCase();
    if (tab === 'regional') setActiveTab('regional');
    if (tab === 'international') setActiveTab('international');
  }, [searchParams]);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    initialPageParam: 1,
    queryKey: ['countries'],
    queryFn: ({ pageParam }) => getCountries(pageParam),
    getNextPageParam: (lastPage: any, allPages: any) => {
      if (getCountriesLength(allPages) === lastPage.count) {
        return;
      }
      return lastPage.prevOffset + 1;
    },
  });

  const pageParamsLength = data?.pageParams?.length ?? 0;

  // ✅ NEW: actualiza URL + tab
  const handleInternational = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveTab('international');

    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', 'international');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // ✅ NEW: actualiza URL + tab
  const handleRegional = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveTab('regional');

    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', 'regional');
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <>
      <StyledResultInputTitleContainer>
        <SearchBundlesInput lang={lang} translate={translate} showLabelRegion={false} />

        <Box my={2}>
          <NavStyledUl className="nav-menu">
            <NavStyledLi className="nav-item none-hover">
              <StyledNavLink
                href="#"
                className="plans"
                $active={activeTab === 'international'}
                onClick={handleInternational}
              >
                {translate ? translate('planes_page.plan_heading') : 'Planes Internacionales'}
              </StyledNavLink>
            </NavStyledLi>

            <NavStyledLi className="nav-item none-hover">
              <StyledNavLink
                href="#"
                className="plans"
                $active={activeTab === 'regional'} // ✅ subrayado también aquí
                onClick={handleRegional}
              >
                {translate ? translate('planes_page.plan_region') : 'Planes Regionales'}
              </StyledNavLink>
            </NavStyledLi>
          </NavStyledUl>
        </Box>

        <h1 style={{ fontFamily: 'Montserrat', textAlign: 'center' }}>
          {translate
            ? translate(activeTab !== 'international' ? 'planes_page.plan_region' : 'planes_page.plan_heading')
            : 'Planes Internacionales'}
        </h1>

        {searchQuery && (
          <h2
            style={{
              textAlign: 'center',
              fontSize: '1.125rem',
              fontWeight: '500',
              marginTop: '20px',
              fontFamily: 'Montserrat',
            }}
          >
            {translate ? translate('planes_page.plan_search') : 'Resultado para: '} {searchQuery}
          </h2>
        )}
      </StyledResultInputTitleContainer>

      {loading ? (
        <Loader />
      ) : (
        <>
          {activeTab === 'international' && (
            <>
              {countries.length === 0 && searchQuery && (
                <p style={{ textAlign: 'center', fontFamily: 'Montserrat' }}>
                  {translate ? translate('planes_page.plan_not_found') : 'Plan no encontrado'}
                </p>
              )}
              <CountriesGrid data={data} translate={translate} lang={lang} />
              {hasNextPage && (
                <Box display="flex" justifyContent="center" marginBottom="50px">
                  <Fab
                    variant="extended"
                    onClick={() => fetchNextPage()}
                    disabled={isFetchingNextPage}
                    sx={{
                      height: '50px',
                      fontSize: '15px',
                      color: 'white',
                      backgroundColor: '#2874a6',
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: '#1f5a85',
                      },
                      '&:disabled': {
                        backgroundColor: 'rgba(40, 116, 166, 0.5)',
                      },
                    }}
                  >
                    {isFetchingNextPage ? (
                      <>
                        <CircularProgress size={20} sx={{ marginRight: 1, color: 'white' }} />
                        {translate ? translate('common.loading') : 'Cargando...'}
                      </>
                    ) : translate ? (
                      translate('common.load_more')
                    ) : (
                      'Cargar más'
                    )}
                  </Fab>
                </Box>
              )}
            </>
          )}

          {activeTab === 'regional' && <RegionalsGrid translate={translate} lang={lang} />}
        </>
      )}

      <>{pageParamsLength >= 2 && <GoToTop />}</>
    </>
  );
};

export default CountriesCatalogue;
