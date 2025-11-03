import { memo } from 'react';
import styles from '@/styles/PlanetListPage.module.scss';
import { pluralize } from '@/utils/helpers';

interface SearchResultsInfoProps {
  searchTerm: string;
  totalResults: number;
  currentPage: number;
  totalPages: number;
}

export const SearchResultsInfo = memo(function SearchResultsInfo({
  searchTerm,
  totalResults,
  currentPage,
  totalPages,
}: SearchResultsInfoProps) {
  if (!searchTerm) return null;

  const hasResults = totalResults > 0;

  return (
    <p className={styles.filter__info} aria-live="polite" role="status">
      Found {totalResults} {pluralize(totalResults, 'planet')}
      {hasResults && ` (Page ${currentPage} of ${totalPages})`}
    </p>
  );
});
