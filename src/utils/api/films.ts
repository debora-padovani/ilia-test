import type { FilmBasic } from '@/types/film';
import { fetchMultiple, type FetchOptions } from './fetch-utils';
import { logError } from '@/utils/errors';

async function fetchFilmByUrl(
  url: string,
  options: FetchOptions = {}
): Promise<FilmBasic | null> {
  try {
    const response = await fetch(url, {
      next: { 
        tags: ['film', url], 
        revalidate: options.revalidate ?? 3600 
      },
      cache: options.cache ?? 'force-cache',
    });

    if (!response.ok) return null;

    const data = await response.json();
    return {
      title: data.title,
      url: data.url,
    };
  } catch (error) {
    logError(`fetchFilmByUrl(${url})`, error);
    return null;
  }
}

export async function fetchFilmsByUrls(
  urls: string[],
  options: FetchOptions = {}
): Promise<FilmBasic[]> {
  return fetchMultiple(urls, (url) => fetchFilmByUrl(url, options));
}
