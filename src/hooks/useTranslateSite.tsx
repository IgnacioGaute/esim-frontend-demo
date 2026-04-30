'use client';
import { useLocale, useTranslations } from 'next-intl';

const useTranslateSite = (content?: string) => {
  const translate = useTranslations(content || '');
  const locale = useLocale();

  return {
    translate,
    lang: locale,
  };
};

export default useTranslateSite;
