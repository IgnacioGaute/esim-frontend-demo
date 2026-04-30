import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useGetCountries } from '~/hooks';

const useSearchBundleInput = (lang: string) => {
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');
  const { handleFindCountriesByParams } = useGetCountries();
  const [open, setOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [countriesData, setCountriesData] = useState<any[]>([]);

  const handleSearch = () => {
    router.push(
      `/esim${
        searchValue !== '' && searchValue ? `?search=${encodeURIComponent(searchValue)}` : ''
      }`
    );
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value);
  };

  useEffect(() => {
    if (searchValue !== '' && searchValue.length > 1) {
      setLoading(true);
      setOpen(true);
      handleFindCountriesByParams({
        search: searchValue,
        lenguage: lang.toUpperCase(),
      })
        .then(res => {
          setCountriesData(res);

          if (res && res.length > 0) {
            setOpen(true);
          } else {
            setOpen(false);
          }
        })
        .finally(() => setLoading(false));
    } else {
      setCountriesData([]);
      setOpen(false);
    }
  }, [searchValue]);

  /*useEffect(() => {
    if (loading) setOpen(true);
  }, [loading]);*/

  useEffect(() => {}, [countriesData]);
  return {
    open,
    router,
    loading,
    setOpen,
    searchValue,
    handleSearch,
    countriesData,
    handleInputChange,
  };
};

export default useSearchBundleInput;
