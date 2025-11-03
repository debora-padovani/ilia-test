import type { PlanetListItem } from '@/types/planets';
import { fetchAPI, type FetchOptions } from './fetch-utils';
import { logError } from '@/utils/errors';

export interface PlanetsResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PlanetListItem[];
}

export async function fetchPlanets(
  options: FetchOptions & { page?: number } = {}
): Promise<PlanetsResponse> {
  const { page = 1, ...fetchOptions } = options;
  
  const endpoint = `/planets${page > 1 ? `?page=${page}` : ''}`;
  const tags = ['planets', `page-${page}`];

  try {
    return await fetchAPI<PlanetsResponse>(endpoint, { ...fetchOptions, tags });
  } catch (error) {
    logError('fetchPlanets', error);
    return {
      count: 0,
      next: null,
      previous: null,
      results: [],
    };
  }
}

export async function fetchPlanetById(
  id: string,
  options: FetchOptions = {}
): Promise<PlanetListItem | null> {
  try {
    return await fetchAPI<PlanetListItem>(`/planets/${id}`, {
      ...options,
      tags: ['planet', id],
    });
  } catch (error) {
    logError(`fetchPlanetById(${id})`, error);
    return null;
  }
}
