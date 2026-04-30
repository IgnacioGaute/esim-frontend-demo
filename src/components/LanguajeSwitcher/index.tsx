'use client';
import LanguageIcon from '@mui/icons-material/Language';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useParams } from 'next/navigation';
import React, { useTransition } from 'react';

import { createLocalizedPathnamesNavigation } from 'next-intl/navigation';
import { localePrefix, locales, pathnames } from '../../configIntl';

export const { Link, getPathname, redirect, usePathname, useRouter } =
  createLocalizedPathnamesNavigation({
    locales,
    pathnames,
    localePrefix,
  });

const LanguageSwitcher: React.FC = () => {
  // const { i18n } = useTranslation();
  // const [isPending, startTransition] = useTransition();
  // const router = useRouter();
  // const pathname = usePathname();
  // const params = useParams();

  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();
  const [lang, setLang] = React.useState<string>(params.lang as string);

  const changeLanguage = (lng: string) => {
    // router.replace({ pathname, params }, { locale: lng });
    // console.log(lng);
    // console.log(params);
    // console.log(pathname);

    // const newLngPathname = pathname.replace(params.lang as string, lng);
    // console.log(newLngPathname);

    // router.replace(newLngPathname);
    setLang(lng);
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        // are used in combination with a given `pathname`. Since the two will
        // always match for the current route, we can skip runtime checks.
        { pathname, params },
        { locale: lng }
      );
    });
  };

  console.log(lang);

  React.useEffect(() => {}, [lang]);

  return (
    <Tooltip title={lang === 'es' ? 'Español' : 'English'}>
      <IconButton onClick={() => changeLanguage(lang === 'es' ? 'en' : 'es')}>
        <LanguageIcon />
      </IconButton>
    </Tooltip>
  );
};

export default LanguageSwitcher;
