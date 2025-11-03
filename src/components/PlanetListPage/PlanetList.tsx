'use client';

import { useState, useMemo, useCallback } from 'react';
import { PlanetFilter } from './PlanetFilter';
import { PlanetGrid } from './PlanetGrid';
import { Pagination } from './Pagination';
import { SearchResultsInfo } from './SearchResultsInfo';
import { ErrorMessage, NoResultsMessage, LoadingIndicator } from './StatusMessages';
import { usePaginatedPlanets } from '@/hooks/usePaginatedPlanets';
import type { PlanetWithFilms, PlanetListItem } from '@/types/planets';
import styles from '@/styles/PlanetListPage.module.scss';
import { filterByName } from '@/utils/helpers';

type PlanetListClientProps = {
  initialPlanets: PlanetWithFilms[];
  allPlanets: PlanetListItem[];
  totalCount: number;
};

function PlanetList({ initialPlanets, allPlanets }: PlanetListClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredPlanets = useMemo(
    () => filterByName(allPlanets, searchTerm),
    [searchTerm, allPlanets]
  );

  const {
    planets,
    currentPage,
    totalPages,
    isLoading,
    error,
    nextPage,
    previousPage,
    goToPage,
  } = usePaginatedPlanets(initialPlanets, filteredPlanets);

  const handleFilterChange = useCallback((newSearchTerm: string) => {
    setSearchTerm(newSearchTerm);
  }, []);

  const hasResults = planets.length > 0;
  const showPagination = totalPages > 1 && !isLoading;
  const showNoResults = !hasResults && searchTerm.trim() !== '';

  return (
    <main className={styles.container}>
      <PlanetFilter onFilterChange={handleFilterChange} />
      
      {error && <ErrorMessage error={error} />}
      
      <SearchResultsInfo
        searchTerm={searchTerm}
        totalResults={filteredPlanets.length}
        currentPage={currentPage}
        totalPages={totalPages}
      />
      
      {isLoading ? (
        <LoadingIndicator />
      ) : (
        <>
          {hasResults && <PlanetGrid planets={planets} />}
          {showNoResults && <NoResultsMessage searchTerm={searchTerm} />}
        </>
      )}

      {showPagination && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onNextPage={nextPage}
          onPreviousPage={previousPage}
          onGoToPage={goToPage}
        />
      )}
    </main>
  );
}

export default PlanetList;