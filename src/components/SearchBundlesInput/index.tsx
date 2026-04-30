'use client';
import { ExpandMore } from '@mui/icons-material';
import SearchIcon from '@mui/icons-material/Search';
import {
  Autocomplete,
  Button,
  InputAdornment,
  Menu,
  MenuItem,
  Snackbar,
  SvgIcon,
  TextField,
} from '@mui/material';
import Link from 'next/link';
import React, { useEffect, useMemo, useState } from 'react';
import { useGetCountries } from '~/hooks';
import { Box, Loader, Text } from '../mui';
import { useSearchBundleInput } from './hooks';
import { StyledCountryFlag, StyledInputContainer, StyledInputSearchButton } from './styles';

type CountryOption = {
  name: string;
  description: string;
  iso: string;
  region: string;
  currency: string[] | null;
  flag?: string;
  enabled?: boolean;
  unavailableMessage?: string | null;
};

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');

const tokenize = (text: string) =>
  normalize(text)
    .split(/[\s,.;:()\-_/]+/)
    .filter(Boolean);

const getOptionWords = (option: CountryOption) => {
  const nameWords = tokenize(option.name || '');
  const isoWord = normalize(option.iso || '');
  return [...nameWords, isoWord];
};

const matchesByWordPrefix = (option: CountryOption, queryTokens: string[]) => {
  if (queryTokens.length === 0) return false;
  const optionWords = getOptionWords(option);
  return queryTokens.every(token => optionWords.some(word => word.startsWith(token)));
};

const alphabeticalCompare = (a: CountryOption, b: CountryOption) =>
  normalize(a.name).localeCompare(normalize(b.name), undefined, {
    sensitivity: 'base',
    ignorePunctuation: true,
  });

const MIN_CHARS = 2;
const MAX_SUGGESTIONS = 5;

export const filterOptionsStrict = (options: CountryOption[], state: { inputValue: string }) => {
  const raw = state.inputValue ?? '';
  const q = normalize(raw);

  if (q.length < MIN_CHARS) return [];

  const tokens = tokenize(raw);
  if (tokens.length === 0) return [];

  const filtered = options.filter(option => matchesByWordPrefix(option, tokens));

  return filtered.sort(alphabeticalCompare).slice(0, MAX_SUGGESTIONS);
};

interface SearchBundlesInputProps {
  lang: string;
  translate?: any;
  showLabelRegion?: boolean;
}

const SearchBundlesInput: React.FC<SearchBundlesInputProps> = ({
  lang,
  translate,
  showLabelRegion = true,
}) => {
  const { countriesData, handleInputChange, loading, open, setOpen, router } =
    useSearchBundleInput(lang);
  const { handleGetRegionsAvailability } = useGetCountries();
  const [regionsAvailability, setRegionsAvailability] = useState<
    { code: string; enabled: boolean; unavailableMessage?: string | null }[]
  >([]);

  useEffect(() => {
    handleGetRegionsAvailability().then(data => {
      console.log('[SearchBundlesInput] regionsAvailability:', data);
      setRegionsAvailability(data);
    });
  }, []);

  const [showError, setShowError] = useState(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [unavailableInfoOpen, setUnavailableInfoOpen] = useState(false);
  const [unavailableInfoMessage, setUnavailableInfoMessage] = useState('');

  const countryBaseUrl = lang ? `/${lang}/plan` : '/plan';

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const displayCountries = useMemo(() => {
    const safeCountries = Array.isArray(countriesData) ? countriesData : [];

    return [...safeCountries].sort((a: CountryOption, b: CountryOption) => {
      if ((a.enabled ?? true) === (b.enabled ?? true)) {
        return alphabeticalCompare(a, b);
      }
      return (a.enabled ?? true) ? -1 : 1;
    });
  }, [countriesData]);

  const unavailableLabel = translate
    ? translate('search_bundles_input.unavailable_label')
    : '(No disponible)';

  const getDisplayName = (country: CountryOption) =>
    `${country.name}${country.enabled === false ? ` ${unavailableLabel}` : ''}`;

  const handleOnChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = event.target.value || '';
    setInputValue(value);
    handleInputChange(event as any);
  };

  const handleNavigateToCountry = (country: CountryOption) => {
    if (country.enabled === false && country.unavailableMessage) {
      setUnavailableInfoMessage(country.unavailableMessage);
      setUnavailableInfoOpen(true);
    }

    router.push(`${countryBaseUrl}/${country.iso}`);
  };

  const handleOnSubmit = () => {
    const normalizedInput = normalize(
      inputValue.replace(new RegExp(`\\s*\\${unavailableLabel}\\s*$`, 'i'), '').trim()
    );

    const selectedCountry = displayCountries.find(
      country => normalize(country.name) === normalizedInput
    );

    if (selectedCountry) {
      handleNavigateToCountry(selectedCountry);
    } else {
      setShowError(true);
      setInputValue('');
    }
  };

  const dataOptionRegion = useMemo(() => {
    const base: { value: string; name: string; enabled?: boolean; unavailableMessage?: string | null }[] = [
      { value: 'Asia', name: 'Asia' },
      { value: 'Africa', name: 'África' },
      { value: 'Caribbean', name: translate('content_home.caribbean') },
      { value: 'Europe', name: translate('content_home.europe') },
      { value: 'North America', name: translate('content_home.north_america') },
      { value: 'South America', name: translate('content_home.south_america') },
      { value: 'Oceania', name: 'Oceania' },
      { value: 'Americas + US + CA', name: 'Americas + US + CA' },
      { value: 'Europe + USA', name: 'Europe + USA' },
      { value: 'Europe + USA + Business Hubs', name: 'Europe + USA + Business Hubs' },
      { value: 'South East Europe', name: 'South East Europe' },
      { value: 'Middle East', name: 'Middle East' },
      { value: 'CENAM', name: 'Central America' },
      { value: 'CIS', name: 'CIS' },
      { value: 'Global', name: 'Global' },
    ];

    return base.map(item => {
      const availability = regionsAvailability.find(r => r.code === item.value);
      if (!availability) return item;
      return { ...item, enabled: availability.enabled, unavailableMessage: availability.unavailableMessage };
    });
  }, [regionsAvailability, translate]);

  return (
    <Box
      width="100%"
      sx={
        showLabelRegion
          ? {
              flexDirection: { xs: 'column', lg: 'row' },
            }
          : {}
      }
      gap={2}
      alignItems="center"
    >
      <StyledInputContainer>
        <Autocomplete
          fullWidth
          freeSolo
          id="asynchronous-autocomplete"
          sx={{
            '&.MuiAutocomplete-hasClearIcon .MuiInputBase-root': {
              paddingRight: '9px',
            },
          }}
          open={open}
          onClose={() => {
            setOpen(false);
          }}
          isOptionEqualToValue={(o, v) => (o as CountryOption).iso === (v as CountryOption).iso}
          onOpen={() => {
            if (displayCountries.length > 0) setOpen(true);
          }}
          getOptionLabel={option =>
            typeof option === 'string' ? option : getDisplayName(option as CountryOption)
          }
          options={displayCountries}
          filterOptions={filterOptionsStrict as any}
          onChange={(_, value) => {
            if (value && typeof value !== 'string' && value.iso) {
              setInputValue(getDisplayName(value));
              handleNavigateToCountry(value);
            } else {
              setShowError(true);
              setInputValue('');
            }
          }}
          renderOption={(props, option) => {
            const { key, ...rest } = props as any;
            const isUnavailable = option.enabled === false;

            return (
              <li key={key} {...rest}>
                <Box direction="row" gap="8px" justifyContent="center" alignItems="center">
                  <Box position="relative">
                    <StyledCountryFlag
                      src={option.flag}
                      alt={option.description}
                      width={25}
                      height={25}
                    />
                  </Box>

                  <Box>
                    <Text
                      fontSize="1.125rem"
                      fontWeight="525"
                      sx={{ color: isUnavailable ? '#C62828' : '#000' }}
                    >
                      {option.name}
                      {isUnavailable ? ` ${unavailableLabel}` : ''}
                    </Text>

                    {isUnavailable && (
                      <Text fontSize="0.875rem" sx={{ color: '#C62828' }}>
                        {translate
                          ? translate('search_bundles_input.unavailable_message')
                          : 'Este destino no está disponible actualmente.'}
                      </Text>
                    )}
                  </Box>
                </Box>
              </li>
            );
          }}
          loading={loading}
          loadingText={
            <React.Fragment>
              <Loader />
            </React.Fragment>
          }
          noOptionsText={
            <React.Fragment>
              <Text>
                {translate
                  ? translate('search_bundles_input.no_options')
                  : 'Lo sentimos, no encontramos el país que buscas.'}
              </Text>
            </React.Fragment>
          }
          renderInput={params => (
            <TextField
              {...params}
              variant="outlined"
              fullWidth
              id="autocomplete-input"
              placeholder={
                translate
                  ? translate('search_bundles_input.placeholder')
                  : '¿A dónde quieres viajar?'
              }
              value={inputValue}
              onKeyDown={(event: React.KeyboardEvent<HTMLInputElement>) => {
                if (event.key === 'Enter') {
                  handleOnSubmit();
                }
              }}
              onChange={handleOnChange}
              InputProps={{
                ...params.InputProps,
                sx: {
                  borderRadius: '15px',
                  height: '70px',
                  width: '100%',
                  backgroundColor: 'white',
                },
                startAdornment: (
                  <InputAdornment position="start">
                    <SvgIcon
                      viewBox="0 0 292 282"
                      style={{ fontSize: '2.5rem', fontWeight: 'bold' }}
                    >
                      <g transform="translate(0.000000,282.000000) scale(0.100000,-0.100000)">
                        <path d="M1345 2325 c-382 -69 -629 -444 -549 -833 52 -254 224 -581 477 -904 122 -157 171 -208 198 -208 28 0 77 51 216 225 92 116 108 131 148 142 97 29 122 152 44 217 -43 36 -115 36 -158 0 -39 -33 -58 -90 -43 -133 10 -29 8 -36 -40 -99 -122 -162 -155 -190 -194 -164 -22 15 -170 211 -250 332 -348 527 -387 891 -125 1150 231 228 574 228 801 0 187 -186 219 -397 110 -723 -44 -129 -44 -130 -71 -74 -14 29 -30 47 -40 47 -18 0 -89 -38 -89 -47 0 -3 28 -57 61 -120 54 -101 64 -114 83 -109 11 3 73 17 136 32 63 14 119 30 124 35 6 5 6 27 0 56 -10 52 -10 52 -91 38 l-41 -7 35 102 c97 283 97 477 -1 675 -97 197 -276 331 -496 371 -91 16 -153 16 -245 -1z" />
                        <path d="M1394 2036 c-234 -59 -337 -328 -203 -530 113 -170 363 -199 518 -60 29 26 62 69 78 102 25 50 28 68 28 152 0 84 -3 102 -28 151 -70 143 -242 224 -393 185z m204 -133 c26 -16 60 -48 77 -71 25 -37 30 -55 33 -117 4 -65 1 -79 -24 -125 -82 -150 -270 -170 -387 -41 -107 118 -58 310 95 374 62 25 146 17 206 -20z" />
                      </g>
                    </SvgIcon>
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <StyledInputSearchButton onClick={handleOnSubmit}>
                      <SearchIcon />
                    </StyledInputSearchButton>
                  </InputAdornment>
                ),
              }}
            />
          )}
        />

        <Snackbar
          open={showError}
          autoHideDuration={3000}
          onClose={() => setShowError(false)}
          message={translate ? translate('search_bundles_input.error') : 'No se encontró el país'}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />

        <Snackbar
          open={unavailableInfoOpen}
          autoHideDuration={3500}
          onClose={() => setUnavailableInfoOpen(false)}
          message={
            translate
              ? translate('search_bundles_input.unavailable_message')
              : 'Este destino no está disponible actualmente.'
          }
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        />
      </StyledInputContainer>

      {showLabelRegion && (
        <Box height={'100%'} sx={{ width: { xs: '100%', lg: '260px' } }}>
          <Button
            id="demo-positioned-button"
            aria-controls={openMenu ? 'demo-positioned-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={openMenu ? 'true' : undefined}
            onClick={handleClick}
            sx={{
              textTransform: 'initial',
              minWidth: '100%',
              justifyContent: 'space-between',
              height: { xs: 52, lg: '100%' },
              borderRadius: { xs: 2, lg: 4 },
              borderColor: 'rgba(0, 0, 0, 0.23)',
              color: '#6b6b6b',
              '& .MuiButton-icon': {
                borderRadius: 2,
                backgroundColor: '#f0eeee',
              },
            }}
            size="large"
            variant="outlined"
            endIcon={<ExpandMore />}
          >
            Regional eSIMs
          </Button>

          <Menu
            id="demo-positioned-menu"
            aria-labelledby="demo-positioned-button"
            anchorEl={anchorEl}
            open={openMenu}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            sx={{
              '& .MuiList-root': {
                minWidth: 260,
              },
            }}
          >
            {dataOptionRegion.map((item, idx) => {
              const isRegionUnavailable = item.enabled === false;
              return (
                <Link
                  href={`${countryBaseUrl}/${item.value}?region=true`}
                  key={idx}
                  style={{
                    textDecorationLine: 'none',
                    color: isRegionUnavailable ? '#C62828' : '#6b6b6b',
                  }}
                >
                  <MenuItem>
                    <span style={{ color: isRegionUnavailable ? '#C62828' : 'inherit', fontWeight: isRegionUnavailable ? 500 : 'inherit' }}>
                      {item.name}
                      {isRegionUnavailable && ` ${unavailableLabel}`}
                    </span>
                    {isRegionUnavailable && (
                      <span style={{ display: 'block', fontSize: '0.8rem', color: '#C62828' }}>
                        {item.unavailableMessage ||
                          (translate
                            ? translate('search_bundles_input.unavailable_message')
                            : 'Este destino no está disponible actualmente.')}
                      </span>
                    )}
                  </MenuItem>
                </Link>
              );
            })}
          </Menu>
        </Box>
      )}
    </Box>
  );
};

export default SearchBundlesInput;