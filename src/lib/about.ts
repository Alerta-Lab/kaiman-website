import type { Locale } from '../i18n';
import { localeUrl } from './locale-url';

export const aboutSlugs = { es: 'sobre-kaiman-studio', en: 'about-kaiman-studio' } as const;
export const aboutPagePath = (locale: Locale) => `${localeUrl(locale, aboutSlugs[locale])}/`;
