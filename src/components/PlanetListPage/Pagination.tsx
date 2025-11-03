import { memo } from 'react';
import styles from '@/styles/PlanetListPage.module.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onNextPage: () => void;
  onPreviousPage: () => void;
  onGoToPage: (page: number) => void;
}

export const Pagination = memo(function Pagination({
  currentPage,
  totalPages,
  onNextPage,
  onPreviousPage,
  onGoToPage,
}: PaginationProps) {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <nav className={styles.pagination} aria-label="Pagination navigation">
      <button
        onClick={onPreviousPage}
        disabled={isFirstPage}
        className={styles.pagination__button}
        aria-label={`Go to previous page (current page: ${currentPage})`}
      >
        ← Previous
      </button>

      <div className={styles.pagination__numbers} role="list">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          const isActive = page === currentPage;

          return (
            <button
              key={page}
              onClick={() => onGoToPage(page)}
              className={`${styles.pagination__number} ${isActive ? styles['pagination__number--active'] : ''
                }`}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>

      <button
        onClick={onNextPage}
        disabled={isLastPage}
        className={styles.pagination__button}
        aria-label={`Go to next page (current page: ${currentPage})`}
      >
        Next →
      </button>
    </nav>
  );
});
