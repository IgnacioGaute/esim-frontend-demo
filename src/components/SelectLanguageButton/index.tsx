'use client';

import LanguageIcon from '@mui/icons-material/Language';
import { Tooltip } from '@mui/material';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslateSite } from '~/hooks';
import {
  LanguageButton,
  LanguageItem,
  LanguageList,
  StyledLanguageImageFlag,
  StyledLanguageSwitcher,
} from './styles';

const SelectLanguageButton = () => {
  const { translate } = useTranslateSite('select_language');
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const currentLocale = useLocale();

  const switchLanguage = (newLocale: string) => {
    const newPathname = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    router.push(newPathname);
    router.refresh();
    setIsOpen(false);
  };

  return (
    <StyledLanguageSwitcher>
      <Tooltip title={translate('iconLang')}>
        <LanguageButton onClick={() => setIsOpen(!isOpen)}>
          <LanguageIcon sx={{ color: 'gray' }} />
        </LanguageButton>
      </Tooltip>
      {isOpen && (
        <LanguageList>
          <LanguageItem
            onClick={() => switchLanguage('en')}
            style={{ fontWeight: currentLocale === 'en' ? 'bold' : 'normal' }}
          >
            <StyledLanguageImageFlag src="/images/dest/us.png" alt="" width="15px" />{' '}
            {translate('language_english')}
          </LanguageItem>
          <LanguageItem
            onClick={() => switchLanguage('es')}
            style={{ fontWeight: currentLocale === 'es' ? 'bold' : 'normal' }}
          >
            <StyledLanguageImageFlag src="/images/dest/es.png" alt="" width="15px" />{' '}
            {translate('language_spanish')}
          </LanguageItem>
          <LanguageItem
            onClick={() => switchLanguage('br')}
            style={{ fontWeight: currentLocale === 'br' ? 'bold' : 'normal' }}
          >
            <StyledLanguageImageFlag src="/images/dest/br.png" alt="" width="15px" />{' '}
            {translate('language_portuguese')}
          </LanguageItem>
        </LanguageList>
      )}
    </StyledLanguageSwitcher>
  );
};

export default SelectLanguageButton;
