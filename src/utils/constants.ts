export const API_CONFIG = {
  DEFAULT_CACHE: 'force-cache' as const,
  DEFAULT_REVALIDATE: 3600, // 1 hour in seconds
  BASE_URL: process.env.API_BASE_URL,
} as const;

export const PAGINATION = {
  ITEMS_PER_PAGE: 10,
  DEFAULT_PAGE: 1,
} as const;

export const FILTER = {
  DEBOUNCE_MS: 300,
  MIN_SEARCH_LENGTH: 0,
} as const;

export const FALLBACKS = {
  NOT_AVAILABLE: 'Not available',
  UNKNOWN: 'unknown',
  EMPTY_ARRAY: [] as const,
} as const;

export const HTTP_STATUS = {
  OK: 200,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
} as const;
