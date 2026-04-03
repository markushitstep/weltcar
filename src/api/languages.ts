import { transformTranslations } from '@/utils/transformTranslations';
import api from './apiInstance';

type Languages = { data: [ { locale: string, name: string } ], fallback: { locale: string, name: string } }

type TranslationMessages = Record<string, string>;

export const getLanguages = async (): Promise<Languages | false> => {
  return new Promise((resolve) => {
    api
      .get('api/languages')
      .then((res) => resolve(res.data))
      .catch((err: { response?: { data?: { message?: string } }; message?: string }) => {
        const detail =
          err.response?.data?.message ?? err.message ?? 'network / server unreachable';
        if (process.env.NODE_ENV === 'development') {
          console.warn('[getLanguages] GET api/languages failed:', detail);
        }
        resolve(false);
      });
  });
};

export const getLanguagesTranslations = async (locale: string) => {
  return new Promise(async (resolve) => {
    try {
      const headers: Record<string, string> = {
        'Accept-Language': locale,
      };

      const res = await api.get('api/languages/translations', { headers });

      if (res.status === 200) {
        const translations = res.data;

        let tr = transformTranslations(translations)

        resolve(tr);
      } else {
        resolve(null);
      }
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } }; message?: string };
      const detail =
        e.response?.data?.message ?? e.message ?? 'network / server unreachable';
      if (process.env.NODE_ENV === 'development') {
        console.warn('[getLanguagesTranslations] failed:', detail);
      }
      resolve(false);
    }
  });
};
