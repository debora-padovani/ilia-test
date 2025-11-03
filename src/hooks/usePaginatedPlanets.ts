'use client';

import { useReducer, useCallback, useEffect } from 'react';
import type { PlanetWithFilms, PlanetListItem } from '@/types/planets';
import { fetchFilmsByUrls } from '@/utils/api/films';
import { PAGINATION } from '@/utils/constants';

interface UsePaginatedPlanetsResult {
  planets: PlanetWithFilms[];
  currentPage: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  goToPage: (page: number) => Promise<void>;
  nextPage: () => Promise<void>;
  previousPage: () => Promise<void>;
}

interface PaginationState {
  planets: PlanetWithFilms[];
  currentPage: number;
  isLoading: boolean;
  error: string | null;
}

type PaginationAction =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: { planets: PlanetWithFilms[]; page: number } }
  | { type: 'FETCH_ERROR'; payload: string }
  | { type: 'RESET'; payload: PlanetWithFilms[] };

function paginationReducer(state: PaginationState, action: PaginationAction): PaginationState {
  switch (action.type) {
    case 'FETCH_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    
    case 'FETCH_SUCCESS':
      return {
        ...state,
        planets: action.payload.planets,
        currentPage: action.payload.page,
        isLoading: false,
        error: null,
      };
    
    case 'FETCH_ERROR':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    
    case 'RESET':
      return {
        ...state,
        planets: action.payload,
        currentPage: PAGINATION.DEFAULT_PAGE,
        isLoading: false,
        error: null,
      };
    
    default:
      return state;
  }
}

export function usePaginatedPlanets(
  initialPlanets: PlanetWithFilms[],
  allPlanets: PlanetListItem[]
): UsePaginatedPlanetsResult {
  const itemsPerPage = PAGINATION.ITEMS_PER_PAGE;
  const totalPages = Math.ceil(allPlanets.length / itemsPerPage);

  const [state, dispatch] = useReducer(paginationReducer, {
    planets: initialPlanets,
    currentPage: PAGINATION.DEFAULT_PAGE,
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    const firstPagePlanets = allPlanets.slice(0, itemsPerPage);
    
    if (firstPagePlanets.length > 0) {
      dispatch({ type: 'FETCH_START' });
      
      Promise.all(
        firstPagePlanets.map(async (planet) => {
          const films = await fetchFilmsByUrls(planet.films);
          return { ...planet, films };
        })
      )
        .then((planets) => {
          dispatch({ 
            type: 'FETCH_SUCCESS', 
            payload: { planets, page: PAGINATION.DEFAULT_PAGE } 
          });
        })
        .catch((err) => {
          dispatch({ 
            type: 'FETCH_ERROR', 
            payload: err instanceof Error ? err.message : 'An error occurred' 
          });
        });
    } else {
      dispatch({ type: 'RESET', payload: [] });
    }
  }, [allPlanets, itemsPerPage]);

  const fetchPlanetsForPage = useCallback(async (page: number) => {
    if (page < 1 || page > totalPages) return;

    dispatch({ type: 'FETCH_START' });

    try {
      const startIndex = (page - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const pagePlanets = allPlanets.slice(startIndex, endIndex);
      
      const planetsWithFilms = await Promise.all(
        pagePlanets.map(async (planet) => {
          const films = await fetchFilmsByUrls(planet.films);
          return { ...planet, films };
        })
      );

      dispatch({ 
        type: 'FETCH_SUCCESS', 
        payload: { planets: planetsWithFilms, page } 
      });
    } catch (err) {
      dispatch({ 
        type: 'FETCH_ERROR', 
        payload: err instanceof Error ? err.message : 'An error occurred' 
      });
    }
  }, [totalPages, allPlanets, itemsPerPage]);

  const goToPage = useCallback((page: number) => {
    return fetchPlanetsForPage(page);
  }, [fetchPlanetsForPage]);

  const nextPage = useCallback(() => {
    if (state.currentPage < totalPages) {
      return fetchPlanetsForPage(state.currentPage + 1);
    }
    return Promise.resolve();
  }, [state.currentPage, totalPages, fetchPlanetsForPage]);

  const previousPage = useCallback(() => {
    if (state.currentPage > 1) {
      return fetchPlanetsForPage(state.currentPage - 1);
    }
    return Promise.resolve();
  }, [state.currentPage, fetchPlanetsForPage]);

  return {
    planets: state.planets,
    currentPage: state.currentPage,
    totalPages,
    isLoading: state.isLoading,
    error: state.error,
    goToPage,
    nextPage,
    previousPage,
  };
}
