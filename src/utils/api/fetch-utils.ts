import { API_CONFIG } from '@/utils/constants';
import { APIError } from '@/utils/errors';

export type FetchOptions = {
  cache?: RequestCache;
  revalidate?: number;
  tags?: string[];
};

export async function fetchAPI<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const {
    cache = API_CONFIG.DEFAULT_CACHE,
    revalidate = API_CONFIG.DEFAULT_REVALIDATE,
    tags = [],
  } = options;

  const url = `${API_CONFIG.BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      next: { tags, revalidate },
      cache,
    });

    if (!response.ok) {
      throw new APIError(
        `Failed to fetch: ${response.statusText}`,
        response.status,
        endpoint
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(
      error instanceof Error ? error.message : 'Unknown error',
      undefined,
      endpoint
    );
  }
}

export async function fetchMultiple<T>(
  urls: string[],
  fetchFn: (url: string) => Promise<T | null>,
  options: { failSilently?: boolean } = {}
): Promise<T[]> {
  const { failSilently = true } = options;

  if (!urls.length) return [];

  try {
    const results = await Promise.all(
      urls.map(url => fetchFn(url))
    );

    return results.filter((item): item is NonNullable<typeof item> => item !== null);
  } catch (error) {
    if (!failSilently) throw error;
    console.error('Error fetching multiple resources:', error);
    return [];
  }
}

export function createMemoizedFetch<T>() {
  const cache = new Map<string, Promise<T>>();

  return async (
    key: string,
    fetchFn: () => Promise<T>,
    ttl?: number
  ): Promise<T> => {
    const cached = cache.get(key);
    if (cached) return cached;

    const promise = fetchFn();
    cache.set(key, promise);

    if (ttl) {
      setTimeout(() => cache.delete(key), ttl);
    }

    return promise;
  };
}
