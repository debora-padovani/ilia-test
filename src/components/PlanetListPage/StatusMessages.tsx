import { memo } from 'react';
import styles from '@/styles/PlanetListPage.module.scss';

interface ErrorMessageProps {
  error: string;
}

export const ErrorMessage = memo(function ErrorMessage({ error }: ErrorMessageProps) {
  return (
    <div className={styles.error} role="alert" aria-live="assertive">
      <p>Error: {error}</p>
    </div>
  );
});

interface NoResultsMessageProps {
  searchTerm: string;
}

export const NoResultsMessage = memo(function NoResultsMessage({ 
  searchTerm 
}: NoResultsMessageProps) {
  return (
    <p className={styles.noResults} role="status">
      No planets found matching &ldquo;{searchTerm}&rdquo;
    </p>
  );
});

export const LoadingIndicator = memo(function LoadingIndicator() {
  return (
    <div className={styles.loading} role="status" aria-live="polite">
      <p>Loading planets...</p>
    </div>
  );
});
