import { FALLBACKS } from '@/utils/constants';

export const extractIdFromUrl = (url: string, resource: 'planets' | 'people' | 'films' = 'planets'): string | null => {
  const match = url.match(new RegExp(`/${resource}/(\\d+)`));
  return match?.[1] ?? null;
};

export const isUnknownOrEmpty = (value: string | undefined | null): boolean => {
  return !value || value === FALLBACKS.UNKNOWN || value.trim() === '';
};

export const formatValueOrFallback = (
  value: string | undefined | null,
  suffix = '',
  fallback = FALLBACKS.NOT_AVAILABLE
): string => {
  return isUnknownOrEmpty(value) ? fallback : `${value}${suffix}`;
};

export const pluralize = (count: number, singular: string, plural?: string): string => {
  if (count === 1) return singular;
  return plural ?? `${singular}s`;
};


export const normalizeSearchTerm = (term: string): string => {
  return term.toLowerCase().trim();
};

export const filterByName = <T extends { name: string }>(
  items: T[],
  searchTerm: string
): T[] => {
  if (!searchTerm.trim()) return items;
  
  const normalized = normalizeSearchTerm(searchTerm);
  return items.filter(item => 
    normalizeSearchTerm(item.name).includes(normalized)
  );
};
