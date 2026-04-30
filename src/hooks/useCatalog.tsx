'use client';

import { useCallback } from 'react';
import { airtimeEsimCompatibleEndpoint } from '~/consts/airtimeEsimCompatibleEndpoint';
import useAxios from './useAxios';
import useNotification from './useNotification';

export interface ApiModel {
  name: string;
  max_eSIMs: number;
}

export interface ApiBrand {
  brand: string;
  models: ApiModel[];
}

export type ApiResponse = { eSims: ApiBrand[] };
export type TSafe = (key: string, fallback: string) => string;

const useEsimCompatibility = (t?: TSafe) => {
  const { requests } = useAxios();
  const { notification } = useNotification();

  const getCatalog = useCallback(async (): Promise<ApiResponse> => {
    try {
      const res = await requests({
        url: airtimeEsimCompatibleEndpoint,
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      return (res?.data as ApiResponse) ?? { eSims: [] };
    } catch (err: any) {
      notification(
        t
          ? t('translate_notification.compatibility.error', 'Error al cargar dispositivos compatibles')
          : 'Error al cargar dispositivos compatibles',
        { variant: 'error' }
      );

      return { eSims: [] };
    }
  }, [requests, notification, t]);

  return { getCatalog };
};

export default useEsimCompatibility;
