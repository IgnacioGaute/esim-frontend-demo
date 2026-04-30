import countries from '../../public/mocks/countries.json';

export const getCountryByBundleName = (bundleName: string) => {
  const split = bundleName.split('_');
  const country = countries.countries.find((country: any) => country.cca2 === split[3]);

  return {
    // countryFlag: country?.flags.svg,
    countryFlag: `https://flagsapi.com/${split[3]}/flat/64.png`,
    country: country?.translations.spa.common,
  };
};
